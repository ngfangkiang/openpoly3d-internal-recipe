// Asset: deer_wildwood | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: quadruped_mount (Wild Quadruped / Forest Stag)
// Fully optimized for WebGL2/WebGPU, zero-dependency procedural geometry, and hybrid PBR.

export const meta = {
    id: 'deer_wildwood',
    name: 'Wildwood Stag',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['deer', 'stag', 'forest', 'nature', 'quadruped', 'animal_wild'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_fawn', options: ['forest_fawn', 'elder_moss', 'spectral_spirit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.30, max: 1.60, step: 0.05 },
        antlerScale: { type: 'number', group: 'structure', default: 1.0, min: 0.0, max: 1.4, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Stag', values: { colorway: 'forest_fawn', accentColor: '', bodyLength: 1.42, antlerScale: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Doe', values: { colorway: 'forest_fawn', accentColor: '', bodyLength: 1.30, antlerScale: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Great Elder Stag', values: { colorway: 'elder_moss', accentColor: '', bodyLength: 1.60, antlerScale: 1.3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spectral Guardian', values: { colorway: 'spectral_spirit', accentColor: '#00E5FF', bodyLength: 1.45, antlerScale: 1.1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wildwood Yearling', values: { colorway: 'forest_fawn', accentColor: '#FF9E2C', bodyLength: 1.35, antlerScale: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['vinyl_forest_druid', 'woodland_modular_shrine', 'ancient_canopy_tree', 'mossy_dungeon_rock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeTaperedTube, makeSmoothBlob, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with strict boundary constraints
    const colorway = pick(options.colorway, ['forest_fawn', 'elder_moss', 'spectral_spirit'], 'forest_fawn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.30, 1.60, 1.42);
    const antlerScale = clamp(options.antlerScale, 0.0, 1.4, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerScale, nightMode, scale: S });

    // Master Palettes (60-30-10 rule matching forest / wildwood aesthetic)
    const PALETTES = {
        forest_fawn: { coat: '#9C6B3F', spots: '#FFF6E5', leather: '#5A3A22', horn: '#D4A24C', gem: '#56A846' },
        elder_moss: { coat: '#5A564C', spots: '#D4CBB5', leather: '#3A414A', horn: '#7A828E', gem: '#2E6F40' },
        spectral_spirit: { coat: '#2E333B', spots: '#3A414A', leather: '#1B1E26', horn: '#1B1E26', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_fawn;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.22 * S, chestRy: 0.32 * S, hipY: 0.94 * S,
        frontZ: bodyLength * 0.35 * S, rearZ: -bodyLength * 0.35 * S,
        saddleZ: 0.0 * S, headLen: 0.38 * S, neckH: 0.62 * S, neckFwd: 0.32 * S
    });

    // PBR Roughness & Material Setup
    const matCoat = makeMat('mat_deer_coat', 'organic_skin', { color: pal.coat, roughness: 0.68, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matSpots = makeMat('mat_deer_spots', 'cloth_accent', { color: pal.spots, roughness: 0.72, metalness: 0.02 });
    const matLeather = makeMat('mat_deer_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matHorn = makeMat('mat_deer_horn', 'wood_natural', { color: pal.horn, roughness: 0.44, metalness: 0.08, microKind: 'horn_bone' });
    const matGem = makeMat('mat_deer_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.15, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_fawn;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_deer_coat) matByName.mat_deer_coat.color.set(p.coat);
        if (matByName.mat_deer_spots) matByName.mat_deer_spots.color.set(p.spots);
        if (matByName.mat_deer_horn) matByName.mat_deer_horn.color.set(p.horn);
        if (matByName.mat_deer_gem) {
            matByName.mat_deer_gem.color.set(g);
            setDayEmissive(matByName.mat_deer_gem, g, 0.15);
            setNightEmissive(matByName.mat_deer_gem, g, 1.40);
        }
    });

    // Core Torso Setup
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.90, 0.02 * S, { dorsalRidge: 0.02, sternalKeel: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('deer_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    // Spot Markings (Procedural Spots aligned onto the rump/flank)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        for (let i = 0; i < 4; i++) {
            const spotZ = L.rearZ + (0.12 * i * S);
            const sSpot = torsoSpec.evalSurfaceAt(spotZ, sgn * (0.35 + i * 0.1), 0.008 * S);
            const spotMesh = makeMesh(`deer_spot_${side}_${i}`, makeSmoothBlob(0.025 * S, 0.035 * S, 0.008 * S), matSpots);
            spotMesh.position.set(spotZ, sSpot.cy + 0.02 * S, sgn * (sSpot.rx + 0.004 * S));
            spotMesh.rotation.set(0, sgn * 0.25, 0.3 * sgn);
            bodyPivot.add(spotMesh);
        }
    }

    // Elegant Slender Neck & Head Configuration
    const headSpec = { headProfile: 'canine_fox', headLen: L.headLen, craniumW: 0.18 * S, craniumH: 0.18 * S, snoutW: 0.08 * S, snoutH: 0.09 * S, snoutDrop: 0.02 * S };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'deer_neck', neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.12 * S, rMid: 0.09 * S, rTip: 0.065 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 30], y: [-45, 45], z: [-15, 15] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.86, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('deer_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matSpots }, { faceHost: headOffset, archetypeRole: 'canine_fox' });

    // Elegant Antler System (Constructed using procedural branching)
    if (antlerScale > 0.05) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const antlerRoot = [sgn * 0.05 * S, 0.09 * S, -0.04 * S];
            const baseDir = [sgn * 0.12 * S, 0.24 * S, 0.06 * S];
            
            // Primary Main Beam
            const beamGeo = makeTaperedTube([antlerRoot, baseDir, [sgn * 0.16 * S * antlerScale, 0.48 * S * antlerScale, -0.06 * S * antlerScale]], 0.022 * S, 0.012 * S, 6);
            const beamMesh = makeMesh(`antler_beam_${side}`, beamGeo, matHorn);
            headOffset.add(beamMesh);

            // Brow Tine (Forward Branch)
            const browGeo = makeTaperedTube([baseDir, [sgn * 0.22 * S * antlerScale, 0.32 * S * antlerScale, 0.14 * S * antlerScale]], 0.014 * S, 0.006 * S, 5);
            const browMesh = makeMesh(`antler_brow_${side}`, browGeo, matHorn);
            headOffset.add(browMesh);

            // Royal Tine (Rearward Branch)
            const royalGeo = makeTaperedTube([[sgn * 0.14 * S * antlerScale, 0.36 * S * antlerScale, -0.02 * S * antlerScale], [sgn * 0.28 * S * antlerScale, 0.52 * S * antlerScale, -0.16 * S * antlerScale]], 0.012 * S, 0.005 * S, 5);
            const royalMesh = makeMesh(`antler_royal_${side}`, royalGeo, matHorn);
            headOffset.add(royalMesh);
        }

        // Small forest essence glowing gem in forehead center
        const gemGeo = makeRoundedBox(0.024 * S, 0.034 * S, 0.018 * S, 0.008 * S, 1, 2.2);
        const foreheadGem = makeMesh('deer_forest_gem', gemGeo, matGem);
        foreheadGem.position.set(0, 0.09 * S, L.headLen * 0.28);
        headOffset.add(foreheadGem);
        gemGeo.dispose();
    }

    // Slender, Anatomical Quadruped Limb Setup
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? -8 : -18;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.38 + Math.cos(a3) * 0.18;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.30;
        const totalDrop = (L.hipY + originY - 0.04 * S) / Math.max(0.6, cosSum);
        
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true, upperLen: totalDrop * 0.44, lowerLen: totalDrop * 0.38, tarsusLen: totalDrop * 0.18,
                rTop: 0.082 * S, rJoint: 0.052 * S, rEnd: 0.036 * S, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.75), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });

            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Cloven Hooves
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHorn }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // Fluffy Short Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSpots, {
        scale: S, style: 'terrestrial', name: 'deer_tail',
        points: [[0, 0, 0], [0, 0.05 * S, -0.08 * S], [0, -0.06 * S, -0.15 * S]],
        radii: [0.038 * S, 0.05 * S, 0.02 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-30, 30] } });
    }

    // Leather Collar with Forest Bell
    const collarPath = [];
    for (let i = 0; i <= 16; i++) {
        const theta = (i / 16) * Math.PI * 2;
        collarPath.push([Math.cos(theta) * 0.125 * S, Math.sin(theta) * 0.11 * S, -0.02 * S]);
    }
    const collarGeo = makeTaperedTube(collarPath, 0.016 * S, 0.016 * S, 6, { closed: true });
    const collarMesh = makeMesh('deer_collar', collarGeo, matLeather);
    neckRes.bones[1].add(collarMesh);

    const bellMesh = makeMesh('deer_bell', makeSmoothBlob(0.028 * S, 0.032 * S, 0.028 * S), matHorn);
    bellMesh.position.set(0, -0.11 * S, -0.01 * S);
    collarMesh.add(bellMesh);

    // Standard Mount & VFX Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.025 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.10 * S, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.04 * S, L.headLen * 0.88], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_deer_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.04 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.04 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.04 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((torsoSpec.evalAtZ(L.saddleZ).rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0
        }
    });
}