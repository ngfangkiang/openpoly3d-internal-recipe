// Asset: rhino_armored_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Shading: hybrid
// Unified "vinyl_chibi" (Amiibo style) chunky war-rhino with modular armor plate tiers.

export const meta = {
    id: 'rhino_armored_mount',
    name: 'Armored Battle Rhino',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'rhino', 'armored', 'beast', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stone_guardian', options: ['stone_guardian', 'volcanic_ash', 'royal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.35, max: 1.70, step: 0.05 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stone Guardian Rhino', values: { colorway: 'stone_guardian', accentColor: '', bodyLength: 1.52, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Wild Rhino', values: { colorway: 'volcanic_ash', accentColor: '', bodyLength: 1.35, hornScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Juggernaut', values: { colorway: 'stone_guardian', accentColor: '', bodyLength: 1.70, hornScale: 1.3, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Arcane Runebound', values: { colorway: 'royal_jade', accentColor: '#FF3B6B', bodyLength: 1.52, hornScale: 1.1, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmored Vanguard', values: { colorway: 'royal_jade', accentColor: '#FF9E2C', bodyLength: 1.58, hornScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'paladin_lance', 'medieval_stable', 'wooden_dungeon_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeRoundedBox, makeLatheProfile,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stone_guardian', 'volcanic_ash', 'royal_jade'], 'stone_guardian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.35, 1.70, 1.52);
    const hornScale = clamp(options.hornScale, 0.7, 1.3, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        stone_guardian: { coat: '#5C626D', horn: '#D1C4AC', leather: '#5A3A22', armor: '#C5A059', gem: '#FF9E2C' },
        volcanic_ash: { coat: '#3E3835', horn: '#EADBC8', leather: '#3B2820', armor: '#8A3B2B', gem: '#FF3B6B' },
        royal_jade: { coat: '#2E5043', horn: '#F5EBE6', leather: '#4A3B32', armor: '#E5D3B3', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.stone_guardian;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.38 * S, chestRy: 0.44 * S, hipY: 0.74 * S,
        frontZ: bodyLength * 0.34 * S, rearZ: -bodyLength * 0.34 * S,
        saddleZ: -0.04 * S, headLen: 0.52 * S, neckH: 0.44 * S, neckFwd: 0.38 * S
    });

    const matCoat = makeMat('mat_rhino_coat', 'organic_skin', { color: pal.coat, roughness: 0.78, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matHorn = makeMat('mat_rhino_horn', 'organic_skin', { color: pal.horn, roughness: 0.62, metalness: 0.05, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_rhino_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matArmor = makeMat('mat_rhino_armor', 'metal_hardware', { color: pal.armor, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
    const matGem = makeMat('mat_rhino_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stone_guardian;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_rhino_coat) matByName.mat_rhino_coat.color.set(p.coat);
        if (matByName.mat_rhino_horn) matByName.mat_rhino_horn.color.set(p.horn);
        if (matByName.mat_rhino_armor) matByName.mat_rhino_armor.color.set(p.armor);
        if (matByName.mat_rhino_gem) {
            matByName.mat_rhino_gem.color.set(g);
            setDayEmissive(matByName.mat_rhino_gem, g, 0.25);
            setNightEmissive(matByName.mat_rhino_gem, g, 1.50);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-24, 24], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.98, 0.06 * S, { 
        dorsalRidge: 0.16, // Heavy rhino hump
        sternalKeel: 0.18, 
        bellyFlat: 0.08 
    });
    bodyPivot.add(markNamedPart(makeMesh('rhino_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const headSpec = { 
        headProfile: 'equine_horse', // Base bone profile matched equine for standard jaw-structure alignment
        headLen: L.headLen, 
        craniumW: 0.32 * S, 
        craniumH: 0.34 * S, 
        snoutW: 0.22 * S, 
        snoutH: 0.24 * S, 
        snoutDrop: 0.08 * S 
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'rhino_neck', neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.26 * S, rMid: 0.22 * S, rTip: 0.18 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-30, 30], z: [-12, 12] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.42, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('rhino_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matLeather }, { faceHost: headOffset, archetypeRole: 'equine_horse', skipNose: true });

    // Procedural Rhino Horns (Primary big horn + Secondary smaller horn)
    const primaryHornGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.08 * S * hornScale, 0.05 * S],
        [0.05 * S * hornScale, 0.22 * S],
        [0.02 * S * hornScale, 0.38 * S],
        [0.0, 0.45 * S * hornScale]
    ], 12);
    const primHorn = makeMesh('rhino_horn_primary', primaryHornGeo, matHorn);
    primHorn.position.set(0, 0.16 * S, L.headLen * 0.72);
    primHorn.rotation.set(-0.35, 0, 0); // Swept back
    headOffset.add(primHorn);

    const secondaryHornGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.05 * S * hornScale, 0.03 * S],
        [0.03 * S * hornScale, 0.12 * S],
        [0.0, 0.20 * S * hornScale]
    ], 12);
    const secHorn = makeMesh('rhino_horn_secondary', secondaryHornGeo, matHorn);
    secHorn.position.set(0, 0.19 * S, L.headLen * 0.48);
    secHorn.rotation.set(-0.25, 0, 0);
    headOffset.add(secHorn);

    if (armorTier >= 2) {
        headOffset.add(makeMesh('rhino_chamfron', makeConformedHeadArmor(headSpec, { clearance: 0.015 * S, spanAngleDeg: 82 }), matArmor));
        
        // Chamfron Gem
        const browGemGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.030 * S, 0.012 * S, 1, 2.4);
        const browGem = makeMesh('rhino_brow_gem', browGemGeo, matGem);
        browGem.position.set(0, 0.23 * S, L.headLen * 0.32);
        headOffset.add(browGem);
    }

    const deg = Math.PI / 180;
    // Leg Generation with explicit sign rules preventing inverted knees
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.25;
        const totalDrop = (L.hipY + originY - 0.05 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true, upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.15 * S, rJoint: 0.10 * S, rEnd: 0.08 * S, profile: 'anatomical_leg', isLeg: true,
                chubbyFlare: 0.22,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });

            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHorn }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matLeather, {
        scale: S, style: 'terrestrial', name: 'rhino_tail',
        points: [[0, 0, 0], [0, -0.15 * S, -0.10 * S], [0, -0.35 * S, -0.15 * S]],
        radii: [0.05 * S, 0.04 * S, 0.02 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-25, 25] } });
    }

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    if (armorTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('rhino_saddle', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ + 0.26 * S, { thickness: 0.03 * S }), matLeather)));
        buildSaddleBedroll('rhino_bedroll', torsoSpec, { cloth: matLeather, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'cantle_transverse', parent: bodyPivot
        });
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.04 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.04 * S, L.saddleZ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-10, 15] }
        });
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.04 * S, 0.38 * S, 0.10 * S, 0.01 * S, 1, 2.8), matArmor);
        iron.position.set(0, -0.20 * S, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -0.38 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.14 * S, -0.06 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.18 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.08 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });
    
    addAutoCollider(animGroup, { name: 'col_rhino_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.05 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.05 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.05 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.40 * S).toFixed(4))
        }
    });
}