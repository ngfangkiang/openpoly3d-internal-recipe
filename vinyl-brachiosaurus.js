// Asset: vinyl_brachiosaurus | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Description: Stylized vinyl-chibi Brachiosaurus with a long upright neck, dome crest, and heavy armor plating.

export const meta = {
    id: 'vinyl_brachiosaurus',
    name: 'Vinyl Brachiosaurus',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'brachiosaurus', 'sauropod', 'prehistoric', 'vinyl', 'toy', 'chibi'],
    region: [],
    cameraPreset: { fov: 38, azimuthDeg: 42, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_forest', options: ['mossy_forest', 'volcanic_ash', 'coral_reef'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Titan', values: { colorway: 'mossy_forest', accentColor: '', neckLength: 1.45, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Brachy', values: { colorway: 'mossy_forest', accentColor: '', neckLength: 1.15, armorTier: 0, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Armored Colossus', values: { colorway: 'volcanic_ash', accentColor: '#FF3B6B', neckLength: 1.75, armorTier: 2, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Arcane Behemoth', values: { colorway: 'coral_reef', accentColor: '#00E5FF', neckLength: 1.50, armorTier: 1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Sauropod', values: { colorway: 'coral_reef', accentColor: '#FF9E2C', neckLength: 1.60, armorTier: 0, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'prehistoric_egg_loot', 'volcanic_nest_diorama', 'explorer_howdah_saddle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedSaddlePad, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with fallback bounds
    const colorway = pick(options.colorway, ['mossy_forest', 'volcanic_ash', 'coral_reef'], 'mossy_forest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLengthVal = clamp(options.neckLength, 1.15, 1.75, 1.45);
    const armorTier = clampInt(options.armorTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength: neckLengthVal, armorTier, nightMode, scale: S });

    // Color Palettes matching vinyl toy archetype
    const PALETTES = {
        mossy_forest: { skin: '#4E7E5A', spots: '#365B40', plate: '#D4A24C', hardware: '#3A414A', energy: '#FF9E2C' },
        volcanic_ash: { skin: '#3D434A', spots: '#2B2F34', plate: '#C93B4B', hardware: '#B8C4D0', energy: '#FF3B6B' },
        coral_reef: { skin: '#2A729E', spots: '#1B4D6C', plate: '#E2C285', hardware: '#D4A24C', energy: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_forest;
    const gemHex = resolveHex(accentColor, pal.energy);

    // Layout configuration scaled to real-world meters
    // Brachiosaurus has a high front silhouette, so we lift the chest and stretch leg length
    const L = strictLayout({
        S,
        bodyLen: 2.2 * S,
        halfL: 1.1 * S,
        chestRx: 0.45 * S,
        chestRy: 0.55 * S,
        hipY: 1.5 * S,
        frontZ: 0.7 * S,
        rearZ: -0.7 * S,
        saddleZ: -0.1 * S,
        headLen: 0.44 * S,
        neckH: 1.4 * neckLengthVal * S,
        neckFwd: 0.4 * neckLengthVal * S
    });

    // PBR Roughness settings
    const matSkin = makeMat('mat_brachy_skin', 'organic_skin', { color: pal.skin, roughness: 0.78, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matSpots = makeMat('mat_brachy_spots', 'cloth_accent', { color: pal.spots, roughness: 0.84, metalness: 0.02 });
    const matPlate = makeMat('mat_brachy_plate', 'secondary_trim', { color: pal.plate, roughness: 0.45, metalness: 0.08, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_brachy_metal', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.88 });
    const matEnergy = makeMat('mat_brachy_energy', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.15,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.15, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_forest;
        const eHex = rHex(applied.accentColor, p.energy);
        if (matByName.mat_brachy_skin) matByName.mat_brachy_skin.color.set(p.skin);
        if (matByName.mat_brachy_spots) matByName.mat_brachy_spots.color.set(p.spots);
        if (matByName.mat_brachy_plate) matByName.mat_brachy_plate.color.set(p.plate);
        if (matByName.mat_brachy_energy) {
            matByName.mat_brachy_energy.color.set(eHex);
            setDayEmissive(matByName.mat_brachy_energy, eHex, 0.15);
            setNightEmissive(matByName.mat_brachy_energy, eHex, 1.4);
        }
    });

    // --- Torso Generation ---
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.78, 0.72, 0.08 * S, { dorsalRidge: 0.06, sternalKeel: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('brachy_torso', torsoSpec.makeTorsoGeo(), matSkin)));

    // --- Neck & Head Generation ---
    // Brachiosaurus head has a rounded cranial dome profile ('draconic' profile used as base for crest lofting)
    const headSpec = { headProfile: 'draconic', headLen: L.headLen, craniumW: 0.25 * S, craniumH: 0.28 * S, snoutW: 0.14 * S, snoutH: 0.14 * S, snoutDrop: 0.02 * S };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'brachy_neck', neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.26 * S, rMid: 0.18 * S, rTip: 0.12 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 4
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 30], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0, 0, 0], [0, 0, 0], { isPreview: false });
    
    // Lofted head & cranial dome (the iconic brachiosaur nose crest)
    const headMesh = markNamedPart(makeMesh('brachy_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matSkin, trim: matSpots, primary: matSkin }, { faceHost: headOffset, archetypeRole: 'draconic', skipNose: false });

    // Procedural Brachiosaurus Crest on head
    const crestGeo = makeRoundedBox(0.08 * S, 0.15 * S, 0.22 * S, 0.04 * S, 1, 2.2);
    const crestMesh = makeMesh('brachy_crest', crestGeo, matPlate);
    crestMesh.position.set(0, 0.16 * S, 0.04 * S);
    headOffset.add(crestMesh);
    crestGeo.dispose();

    // --- Armor Plating Tier System ---
    if (armorTier >= 1) {
        // Shoulder Guards / Flank Shields conformed to the giant body
        const flankShieldGeo = makeRoundedBox(0.12 * S, 0.5 * S, 0.8 * S, 0.03 * S, 1, 2.4);
        const shieldL = makeMesh('brachy_shield_l', flankShieldGeo, matPlate);
        shieldL.position.set(L.chestRx * 0.95, 0.1 * S, L.frontZ * 0.4);
        shieldL.rotation.set(0, 0, -0.2);
        bodyPivot.add(shieldL);

        const shieldR = makeMesh('brachy_shield_r', flankShieldGeo, matPlate);
        shieldR.position.set(-L.chestRx * 0.95, 0.1 * S, L.frontZ * 0.4);
        shieldR.rotation.set(0, 0, 0.2);
        bodyPivot.add(shieldR);
        flankShieldGeo.dispose();
    }
    if (armorTier >= 2) {
        // Heavy Collar Neck Ring
        const neckSpikeGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.08 * S, 0.01 * S, 1, 2.2);
        const collarRing = makeMesh('brachy_collar_ring', makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.4), matMetal);
        collarRing.position.set(0, 0, 0);
        neckRes.bones[1].add(collarRing);

        // Mounted spikes and runic energy gem on collar ring
        const gemGeo = makeRoundedBox(0.04 * S, 0.04 * S, 0.02 * S, 0.01 * S, 1, 2.4);
        const collarGem = makeMesh('collar_gem', gemGeo, matEnergy);
        collarGem.position.set(0, 0.07 * S, 0.18 * S);
        collarRing.add(collarGem);
        gemGeo.dispose();
    }

    // --- Heavy Pillar-like Dinosaur Limbs ---
    const deg = Math.PI / 180;
    // Front legs are longer for Brachiosaurus
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 5 : -10;
        const lowerX = isFront ? -10 : 25;
        const ankleX = isFront ? -5 : -15;
        
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.15;
        
        // Front legs drop further due to skeletal chest height
        const targetHipY = isFront ? L.hipY + 0.15 * S : L.hipY;
        const totalDrop = (targetHipY + originY - 0.04 * S) / Math.max(0.5, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.20,
                rTop: (isFront ? 0.24 : 0.20) * S,
                rJoint: (isFront ? 0.16 : 0.14) * S,
                rEnd: 0.11 * S,
                profile: 'round',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY + (isFront ? 0.15 * S : 0), zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });

            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Rounded heavy sauropod foot hooves/paws
            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', { primary: matSkin, claw: matPlate }, { scale: S });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);
        }
    }

    // --- Heavy Tail ---
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'brachy_tail',
        points: [[0, -0.05 * S, 0], [0, -0.32 * S, -0.4 * S], [0, -0.8 * S, -0.9 * S]],
        radii: [0.18 * S, 0.12 * S, 0.04 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-25, 25] } });
    }

    // --- Saddle & Sockets ---
    if (armorTier >= 1) {
        // Broad sauropod double-seat pad
        bodyPivot.add(markNamedPart(makeMesh('brachy_saddle', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.45 * S, L.saddleZ + 0.45 * S, { thickness: 0.04 * S }), matSpots)));
    }

    // Two rider seats for a massive beast (rear seat and front seat)
    const seatPt1 = torsoSpec.evalSurfaceAt(L.saddleZ - 0.15 * S, 0, 0.04 * S);
    const seatPt2 = torsoSpec.evalSurfaceAt(L.saddleZ + 0.25 * S, 0, 0.04 * S);
    addSocket('rider_seat', bodyPivot, seatPt1, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('rider_seat_front', bodyPivot, seatPt2, [0, 0, 0], { accepts: ['character_rider'] });

    // Accessory sockets
    addSocket('head_top', headOffset, [0, 0.24 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.08 * S, L.headLen * 0.88], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_brachy_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.1 * S).toFixed(4)),
            frontLegLength: Number((L.hipY + 0.15 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.1 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((L.chestRx * 1.8).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stridePhaseCount: 4
        }
    });
}