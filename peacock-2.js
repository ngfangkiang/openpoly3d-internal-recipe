// Asset: peacock | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Description: Stylized "vinyl_chibi" Peacock with an ornate, fan-shaped tail crest, a crowned head, and rich, vibrant colors.
// Archetype: creature_mount | Rig Class: aquatic_flyer

export const meta = {
    id: 'peacock',
    name: 'Royal Peacock',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 0.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['creature_pet', 'flying_creature'],
    sceneTags: ['bird', 'peacock', 'feather', 'royal', 'vinyl_chibi', 'forest'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_indigo', options: ['royal_indigo', 'emerald_forest', 'golden_empress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crestFanScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        bodyLength: { type: 'number', group: 'proportion', default: 0.50, min: 0.42, max: 0.60, step: 0.04 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Peacock', values: { colorway: 'royal_indigo', accentColor: '', crestFanScale: 1.0, bodyLength: 0.50, hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chibi Chick', values: { colorway: 'emerald_forest', accentColor: '', crestFanScale: 0.8, bodyLength: 0.42, hasCrownCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Emperor Tail', values: { colorway: 'royal_indigo', accentColor: '', crestFanScale: 1.3, bodyLength: 0.60, hasCrownCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Avian', values: { colorway: 'royal_indigo', accentColor: '#00E5FF', crestFanScale: 1.1, bodyLength: 0.50, hasCrownCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Empress', values: { colorway: 'golden_empress', accentColor: '#FF9E2C', crestFanScale: 1.2, bodyLength: 0.54, hasCrownCrest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_aegis_wings', 'golden_mochi_shiba', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeTaperedTube, makeCurvedPatch, makeFaceted, makeRoundedBox,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_indigo', 'emerald_forest', 'golden_empress'], 'royal_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crestFanScale = clamp(options.crestFanScale, 0.8, 1.3, 1.0);
    const bodyLength = clamp(options.bodyLength, 0.42, 0.60, 0.50);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, crestFanScale, bodyLength, hasCrownCrest, nightMode, scale: S });

    const PALETTES = {
        royal_indigo: { body: '#0A2540', chest: '#005F73', wing: '#001219', beak: '#E9D8A6', fan: '#005F73', eye_spot: '#00E5FF', glow: '#00E5FF' },
        emerald_forest: { body: '#1A4314', chest: '#55A846', wing: '#0F250E', beak: '#FFF6E5', fan: '#3B8C5A', eye_spot: '#9EFF00', glow: '#9EFF00' },
        golden_empress: { body: '#5C401E', chest: '#D4A24C', wing: '#3D2810', beak: '#EEF5FB', fan: '#C98A3B', eye_spot: '#FF9E2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_indigo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.14 * S, chestRy: 0.16 * S, headLen: 0.22 * S, fanScl: crestFanScale * S
    });

    // materials
    const matBody = makeMat('mat_peacock_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.04, aoShadowTint: 'plum_vinyl' });
    const matChest = makeMat('mat_peacock_chest', 'organic_skin', { color: pal.chest, roughness: 0.34, metalness: 0.08 });
    const matBeak = makeMat('mat_peacock_beak', 'metal_hardware', { color: pal.beak, roughness: 0.30, metalness: 0.12 });
    const matWing = makeMat('mat_peacock_wing', 'secondary_trim', { color: pal.wing, roughness: 0.52, metalness: 0.02 });
    const matFan = makeMat('mat_peacock_fan', 'organic_skin', { color: pal.fan, roughness: 0.44, metalness: 0.06 });
    const matGlow = makeMat('mat_peacock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.8 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_indigo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_peacock_body) matByName.mat_peacock_body.color.set(p.body);
        if (matByName.mat_peacock_chest) matByName.mat_peacock_chest.color.set(p.chest);
        if (matByName.mat_peacock_beak) matByName.mat_peacock_beak.color.set(p.beak);
        if (matByName.mat_peacock_wing) matByName.mat_peacock_wing.color.set(p.wing);
        if (matByName.mat_peacock_fan) matByName.mat_peacock_fan.color.set(p.fan);
        if (matByName.mat_peacock_glow) {
            matByName.mat_peacock_glow.color.set(g);
            setDayEmissive(matByName.mat_peacock_glow, g, 0.4);
            setNightEmissive(matByName.mat_peacock_glow, g, 1.8);
        }
    });

    // body_pivot starts at standard vertical offset to touch ground flat (chibi leg height included)
    const legH = 0.14 * S;
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, legH + L.chestRy, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-15, 15] }
    }));

    // Torso (plump round chibi body shape)
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.95, 0.85, 0.01 * S, { dorsalRidge: 0.02, sternalKeel: 0.06 });
    bodyPivot.add(markNamedPart(makeMesh('peacock_torso', torsoSpec.makeTorsoGeo(), matBody)));

    // Ventral / Breast Patch
    const sMid = torsoSpec.evalAtZ(0);
    const breastGeo = makeCurvedPatch(sMid.rx * 1.25, L.len * 0.65, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.9 });
    const breastMesh = makeMesh('peacock_breast_patch', breastGeo, matChest);
    breastMesh.rotation.x = Math.PI * 0.45; // forward tilting chest curve
    breastMesh.position.set(0, sMid.botY + 0.006 * S, L.halfL * 0.45);
    bodyPivot.add(breastMesh);
    breastGeo.dispose();

    // Wings (tucked on sides)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * L.chestRx * 0.95, 0.02 * S, 0], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-15, 15], z: [-20, 20] }
        }));

        const wingGeo = makeRoundedBox(0.04 * S, L.chestRy * 1.6, L.len * 0.6, 0.015 * S, 2);
        const wingMesh = makeMesh(`peacock_wing_${side}`, wingGeo, matWing);
        wingMesh.position.set(sgn * 0.015 * S, -0.04 * S, -0.02 * S);
        wingMesh.rotation.y = -sgn * 0.1;
        wingMesh.rotation.z = sgn * 0.05;
        wingPivot.add(wingMesh);
    }

    // Neck & Head
    const neckPivot = markNamedPart(makeBonePivot('neck_pivot', bodyPivot, [0, L.chestRy * 0.6, L.halfL * 0.65], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 20], y: [-25, 25] }
    }));
    
    // Slender beveled neck tube
    const neckGeo = makeTaperedTube([[0, 0, 0], [0, L.chestRy * 0.8, L.chestRx * 0.4], [0, L.chestRy * 1.5, L.chestRx * 0.6]], [0.05 * S, 0.042 * S, 0.034 * S], 12, 6);
    neckPivot.add(makeMesh('peacock_neck', neckGeo, matBody));
    neckGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, L.chestRy * 1.5, L.chestRx * 0.6], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    // Chibi Head Loft
    const headSpec = { headProfile: 'stylizedPet', headLen: L.headLen, craniumW: 0.15 * S, craniumH: 0.16 * S, snoutW: 0.06 * S, snoutH: 0.06 * S, snoutDrop: 0.01 * S };
    const headMesh = markNamedPart(makeMesh('peacock_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    // Beak
    const beakGeo = makeTaperedTube([[0, 0, 0], [0, -0.012 * S, 0.06 * S], [0, -0.03 * S, 0.08 * S]], [0.032 * S, 0.02 * S, 0.004 * S], 8, 4);
    const beakMesh = makeMesh('peacock_beak', beakGeo, matBeak);
    beakMesh.position.set(0, -0.01 * S, L.headLen * 0.45);
    headPivot.add(beakMesh);
    beakGeo.dispose();

    // Eyes (Low and Wide)
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matChest }, { archetypeRole: 'stylizedPet', irisColor: '#001219' });

    // Crown Crest (3 elegant feather tips on stems)
    if (hasCrownCrest) {
        const crestPivot = mountPivotAtLocal('crest_pivot', headPivot, [0, L.headLen * 0.55, -0.02 * S], {
            role: 'secondary_joint', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-10, 10], y: [-15, 15] }
        });

        for (let i = -1; i <= 1; i++) {
            const spreadAngle = i * 0.25;
            const stemGeo = makeTaperedTube([[0, 0, 0], [i * 0.03 * S, 0.08 * S, -0.02 * S]], [0.005 * S, 0.003 * S], 6, 4);
            const stem = makeMesh(`crest_stem_${i + 1}`, stemGeo, matBody);
            stem.rotation.z = spreadAngle;
            crestPivot.add(stem);
            stemGeo.dispose();

            const plumeGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
            const plume = makeMesh(`crest_plume_${i + 1}`, plumeGeo, matGlow);
            plume.position.set(i * 0.032 * S, 0.088 * S, -0.02 * S);
            plume.scale.set(1.0, 1.4, 0.4);
            plume.rotation.z = spreadAngle;
            crestPivot.add(plume);
        }
    }

    // Legs & Feet (Chibi Stylized Legs)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = mountPivotAtLocal(`leg_${side}_pivot`, bodyPivot, [sgn * L.chestRx * 0.55, -L.chestRy * 0.9, -0.04 * S], {
            role: 'hind_limb_upper', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
        });

        // Leg bone stem
        const thighGeo = makeTaperedTube([[0, 0, 0], [0, -legH, 0]], [0.022 * S, 0.015 * S], 8, 4);
        const thigh = makeMesh(`thigh_${side}`, thighGeo, matBeak);
        legPivot.add(thigh);
        thighGeo.dispose();

        // Claw / Foot pad flat on y = 0
        const footPivot = mountPivotAtLocal(`foot_${side}_pivot`, legPivot, [0, -legH, 0], {
            role: 'ankle_joint', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 20] }
        });

        const clawGeo = makeRoundedBox(0.06 * S, 0.012 * S, 0.08 * S, 0.004 * S, 2);
        const claw = makeMesh(`foot_pad_${side}`, clawGeo, matBeak);
        claw.position.set(0, 0.006 * S, 0.02 * S); // slightly forward
        footPivot.add(claw);
    }

    // The Grand Tail Fan (Anatomical peacock crown of tail feathers)
    // Linked as tail bone chain for swaying animation
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, -0.02 * S, -L.halfL * 0.85], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-25, 25] }
    }));
    registerJoint(tailPivot, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] } });

    // Fan-out Feather Struts
    const fanFeathersCount = 9;
    const stepRad = Math.PI / (fanFeathersCount - 1); // 180 degrees spread

    for (let i = 0; i < fanFeathersCount; i++) {
        const angle = Math.PI - (i * stepRad); // spread from left to right
        const spreadX = Math.cos(angle) * 0.44 * L.fanScl;
        const spreadY = Math.sin(angle) * 0.48 * L.fanScl;
        const depthZ = -Math.abs(Math.sin(angle)) * 0.08 * L.fanScl - 0.02 * S;

        // Feather shaft
        const shaftGeo = makeTaperedTube([[0, 0, 0], [spreadX, spreadY, depthZ]], [0.014 * S, 0.006 * S], 8, 4);
        const shaft = makeMesh(`feather_shaft_${i}`, shaftGeo, matBody);
        tailPivot.add(shaft);
        shaftGeo.dispose();

        // Eye spot medallion (Teardrop shape)
        const eyeSpotGeo = makeRoundedBox(0.08 * S, 0.12 * S, 0.015 * S, 0.01 * S, 2);
        const medallion = makeMesh(`feather_eye_${i}`, eyeSpotGeo, matFan);
        medallion.position.set(spreadX, spreadY, depthZ);
        // Face the camera (tilt to radial angle)
        medallion.rotation.z = angle - Math.PI / 2;
        tailPivot.add(medallion);

        // Glowing center core (Ocellus)
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
        const core = makeMesh(`feather_core_${i}`, coreGeo, matGlow);
        core.position.set(spreadX, spreadY, depthZ + 0.009 * S);
        core.scale.set(1.0, 1.3, 0.4);
        core.rotation.z = angle - Math.PI / 2;
        tailPivot.add(core);
    }

    // Sockets & Colliders
    addSocket('head_top', headPivot, [0, L.headLen * 0.4, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, [0, -0.04 * S, L.headLen * 0.4], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_peacock_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wingSpan: Number((L.chestRx * 2).toFixed(4)), tailLength: Number((0.55 * L.fanScl).toFixed(4)) }
    });
}