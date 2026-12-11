// Asset: abyssal_angler_beast | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Armored vinyl-chibi anglerfish, hinged fanged maw, modular bioluminescent lure, skinned propulsion tail, encrusted barnacle-ring asymmetry

export const meta = {
    id: 'abyssal_angler_beast',
    name: 'Abyssal Angler Beast',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'abyssal_predator'],
    sceneTags: ['aquatic', 'anglerfish', 'abyssal', 'beast', 'underwater', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'trench_indigo', options: ['trench_indigo', 'volcanic_vent', 'glacial_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.26, min: 1.08, max: 1.50, step: 0.06 },
        finSpan: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.62, step: 0.04 },
        lureStyle: { type: 'select', group: 'structure', default: 'lantern_esca', options: ['lantern_esca', 'twin_tendril', 'crown_spine'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Angler',
            values: { colorway: 'trench_indigo', accentColor: '', bodyLength: 1.26, finSpan: 0.46, lureStyle: 'lantern_esca', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Trench Hatchling',
            values: { colorway: 'glacial_abyss', accentColor: '', bodyLength: 1.08, finSpan: 0.34, lureStyle: 'crown_spine', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Trench Tyrant',
            values: { colorway: 'volcanic_vent', accentColor: '', bodyLength: 1.50, finSpan: 0.62, lureStyle: 'twin_tendril', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Lure Hunt',
            values: { colorway: 'trench_indigo', accentColor: '#00E5FF', bodyLength: 1.32, finSpan: 0.50, lureStyle: 'lantern_esca', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vent Twin-Stalker',
            values: { colorway: 'volcanic_vent', accentColor: '#FF9E2C', bodyLength: 1.38, finSpan: 0.54, lureStyle: 'twin_tendril', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_reef_vent', 'deep_sea_nautilus', 'bioluminescent_jelly_drifter', 'trench_diver_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['trench_indigo', 'volcanic_vent', 'glacial_abyss'], 'trench_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.50, 1.26);
    const finSpan = clamp(options.finSpan, 0.34, 0.62, 0.46);
    const lureStyle = pick(options.lureStyle, ['lantern_esca', 'twin_tendril', 'crown_spine'], 'lantern_esca');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, lureStyle, nightMode, scale: S });

    const PALETTES = {
        trench_indigo: { body: '#1C2A45', belly: '#5C748F', armor: '#121C30', fin: '#265E78', bone: '#DDD3BE', metal: '#D4A24C', stone: '#68717D', glow: '#00E5FF' },
        volcanic_vent: { body: '#2C1D24', belly: '#7E5A52', armor: '#1A1015', fin: '#8F382E', bone: '#E4D2B8', metal: '#D4A24C', stone: '#575258', glow: '#FF9E2C' },
        glacial_abyss: { body: '#1B3D52', belly: '#8BB5C9', armor: '#102636', fin: '#34819C', bone: '#E6EEF2', metal: '#B8C4D0', stone: '#768694', glow: '#72F2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.trench_indigo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.31 * S,
        headLen: 0.48 * S,
        craniumW: 0.36 * S,
        craniumH: 0.30 * S,
        snoutW: 0.28 * S,
        snoutH: 0.19 * S,
        finSpan: finSpan * S,
        tailLen: 0.68 * S,
        rBulb: 0.048 * S,
        rBarnacle: 0.036 * S,
        rRing: 0.044 * S
    });

    const matBody = makeMat('mat_angler_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_angler_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matArmor = makeMat('mat_angler_armor', 'primary_surface', { color: pal.armor, roughness: 0.56, metalness: 0.08, microKind: 'horn_bone' });
    const matFin = makeMat('mat_angler_fin', 'secondary_trim', { color: pal.fin, roughness: 0.46, metalness: 0.04 });
    const matBone = makeMat('mat_angler_bone', 'secondary_trim', { color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_angler_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matStone = makeMat('mat_angler_barnacle', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matGlow = makeMat('mat_angler_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.trench_indigo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_angler_body) matByName.mat_angler_body.color.set(p.body);
        if (matByName.mat_angler_belly) matByName.mat_angler_belly.color.set(p.belly);
        if (matByName.mat_angler_armor) matByName.mat_angler_armor.color.set(p.armor);
        if (matByName.mat_angler_fin) matByName.mat_angler_fin.color.set(p.fin);
        if (matByName.mat_angler_bone) matByName.mat_angler_bone.color.set(p.bone);
        if (matByName.mat_angler_metal) matByName.mat_angler_metal.color.set(p.metal);
        if (matByName.mat_angler_barnacle) matByName.mat_angler_barnacle.color.set(p.stone);
        if (matByName.mat_angler_glow) {
            matByName.mat_angler_glow.color.set(g);
            setDayEmissive(matByName.mat_angler_glow, g, 0.48);
            setNightEmissive(matByName.mat_angler_glow, g, 1.75);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.72, 0.54, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.18, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('angler_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0.04 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.54, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('angler_belly_plate', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.04 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const keelPts = [];
    for (let i = 0; i <= 4; i++) {
        const z = L.halfL * (0.48 - i * 0.24);
        const sl = torsoSpec.evalAtZ(z);
        keelPts.push([0, sl.botY + 0.010 * S, z]);
    }
    const keelGeo = makeTaperedTube(keelPts, [0.014 * S, 0.022 * S, 0.020 * S, 0.014 * S, 0.008 * S], 10, 6, { profile: 'd_trim', normalHint: [0, -1, 0] });
    bodyPivot.add(makeMesh('angler_ventral_keel', keelGeo, matArmor));
    keelGeo.dispose();

    // Overlapping armored dorsal scute plates + spine ridges for top-down & back-3/4 silhouette
    const scuteZs = [L.halfL * 0.44, L.halfL * 0.14, -L.halfL * 0.16];
    for (let i = 0; i < scuteZs.length; i++) {
        const z = scuteZs[i];
        const frame = torsoSpec.evalSurfaceFrameAt(z, 0, 0.006 * S);
        const sl = torsoSpec.evalAtZ(z);
        const pW = sl.rx * (1.16 - i * 0.10);
        const pL = L.len * (0.20 - i * 0.02);
        const scuteGeo = makeCurvedPatch(pW, pL, 0.016 * S, 1 / (sl.rx * 0.96), 0, { oval: 0.78 });
        const scute = makeMesh(`angler_dorsal_scute_${i + 1}`, scuteGeo, matArmor);
        scute.rotation.x = -Math.PI * 0.5;
        scute.position.set(frame.pos[0], frame.pos[1] - 0.004 * S, frame.pos[2]);
        bodyPivot.add(scute);
        scuteGeo.dispose();

        const spineH = (0.085 - i * 0.014) * S;
        const spineGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.004 * S], [0.013 * S, spineH * 0.55], [0, spineH]], 6);
        const spine = makeMesh(`angler_dorsal_spine_${i + 1}`, bakeConvexEdgeHighlight(makeFaceted(spineGeo)), matBone);
        spine.position.set(frame.pos[0], frame.pos[1] - 0.012 * S, frame.pos[2] - 0.01 * S);
        spine.rotation.x = -0.46 - i * 0.08;
        bodyPivot.add(spine);
        spineGeo.dispose();
    }

    // Flush operculum gill covers + secondary gill ridges + lateral bioluminescent photophores
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.48, sgn * (96 * Math.PI / 180), 0.003 * S);
        const gillGeo = makeTaperedTube(
            [[0, 0.10 * S, 0.024 * S], [sgn * 0.016 * S, 0.01 * S, -0.004 * S], [0, -0.095 * S, 0.026 * S]],
            [0.011 * S, 0.020 * S, 0.011 * S], 10, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gill = makeMesh(`angler_operculum_${tag}`, gillGeo, matArmor);
        gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(gill);
        gillGeo.dispose();

        for (let g = 0; g < 2; g++) {
            const slitZ = L.halfL * (0.36 - g * 0.09);
            const slitPt = torsoSpec.evalSurfaceAt(slitZ, sgn * (98 * Math.PI / 180), 0.002 * S);
            const slitGeo = makeTaperedTube(
                [[0, 0.052 * S, 0.010 * S], [sgn * 0.008 * S, 0, 0], [0, -0.052 * S, 0.010 * S]],
                [0.006 * S, 0.010 * S, 0.006 * S], 6, 5, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const slit = makeMesh(`angler_gill_slit_${tag}_${g + 1}`, slitGeo, matFin);
            slit.position.set(slitPt[0], slitPt[1], slitPt[2]);
            bodyPivot.add(slit);
            slitGeo.dispose();
        }

        const photoZs = [L.halfL * 0.22, 0.0, -L.halfL * 0.22, -L.halfL * 0.44];
        for (let p = 0; p < photoZs.length; p++) {
            const pPt = torsoSpec.evalSurfaceAt(photoZs[p], sgn * (86 * Math.PI / 180), 0.002 * S);
            const pGeo = makeFaceted(new THREE.OctahedronGeometry((0.017 - p * 0.002) * S, 0));
            const photophore = makeMesh(`angler_photophore_${tag}_${p + 1}`, pGeo, matGlow, false);
            photophore.position.set(pPt[0], pPt[1], pPt[2]);
            photophore.scale.set(0.65, 0.85, 1.25);
            bodyPivot.add(photophore);
            pGeo.dispose();
        }
    }

    // Hero Asymmetry (Left Shoulder Flank): Encrusted abyssal barnacles + sunken brass harpoon shackle ring
    const barnacleConfigs = [
        { z: L.halfL * 0.18, ang: 58 * Math.PI / 180, sc: 1.0 },
        { z: L.halfL * 0.08, ang: 68 * Math.PI / 180, sc: 0.74 }
    ];
    for (let b = 0; b < barnacleConfigs.length; b++) {
        const cfg = barnacleConfigs[b];
        const bFrame = torsoSpec.evalSurfaceFrameAt(cfg.z, cfg.ang, -0.008 * S);
        const rB = L.rBarnacle * cfg.sc;
        const hB = 0.042 * S * cfg.sc;
        const bGeo = makeLatheProfile([[0, 0], [rB, 0.003 * S], [rB * 0.72, hB * 0.65], [rB * 0.48, hB], [0, hB * 0.72]], 7);
        const barnacle = makeMesh(`angler_barnacle_l_${b + 1}`, bakeConvexEdgeHighlight(makeFaceted(bGeo)), matStone);
        barnacle.position.set(bFrame.pos[0], bFrame.pos[1], bFrame.pos[2]);
        barnacle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(bFrame.normal[0], bFrame.normal[1], bFrame.normal[2]).normalize());
        bodyPivot.add(barnacle);
        bGeo.dispose();
    }
    const ringFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.24, 72 * Math.PI / 180, -0.006 * S);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 16);
    const relicRing = makeMesh('angler_relic_ring_l', ringGeo, matMetal);
    relicRing.position.set(ringFrame.pos[0] + 0.012 * S, ringFrame.pos[1], ringFrame.pos[2]);
    relicRing.rotation.set(0.35, 0.55, 0.22);
    bodyPivot.add(relicRing);
    ringGeo.dispose();

    // Head Pivot & Sculpted Abyssal Predator Cranium + Articulated Maw
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.03 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.04 * S,
        browRidge: 0.16,
        cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('angler_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matArmor, horn: matBone, teeth: matBone },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'slit', jawOpenRatio: 0.34, hasArticulatedJaw: true, fangPairs: 4 }
    );

    // Swept Supraorbital Brow Horns (L/R)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bPt = evalCreatureHeadPoint(headSpec, 0.38, sgn * 36, -0.008 * S);
        const browGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.045 * S, 0.038 * S, -0.055 * S], [sgn * 0.068 * S, 0.052 * S, -0.135 * S]],
            [0.022 * S, 0.015 * S, 0.005 * S], 8, 6
        );
        const browHorn = makeMesh(`angler_brow_horn_${tag}`, browGeo, matBone);
        browHorn.position.set(bPt[0], bPt[1], bPt[2]);
        headPivot.add(browHorn);
        browGeo.dispose();
    }

    // Embedded Chin Sensory Barbels (embedded >= 0.03*S into lower mandible)
    const jawHost = face?.jawHost || face?.jawPivot || headPivot;
    const barbelConfigs = [
        { x: 0, z: 0.24 * S, len: 0.12 * S, sweepX: 0 },
        { x: 0.075 * S, z: 0.19 * S, len: 0.10 * S, sweepX: 0.045 * S },
        { x: -0.075 * S, z: 0.19 * S, len: 0.10 * S, sweepX: -0.045 * S }
    ];
    for (let i = 0; i < barbelConfigs.length; i++) {
        const bc = barbelConfigs[i];
        const barbGeo = makeTaperedTube(
            [[bc.x, -0.025 * S, bc.z], [bc.x + bc.sweepX * 0.5, -0.095 * S, bc.z + 0.02 * S], [bc.x + bc.sweepX, -0.045 * S - bc.len, bc.z - 0.025 * S]],
            [0.014 * S, 0.009 * S, 0.004 * S], 8, 5
        );
        jawHost.add(makeMesh(`angler_chin_barbel_${i + 1}`, barbGeo, matFin));
        barbGeo.dispose();
    }

    // Modular Bioluminescent Angler Lure Apparatus (lure_pivot + core_pivot)
    const lurePivot = markNamedPart(mountPivotAtLocal('lure_pivot', headPivot, [0, L.craniumH * 0.42, 0.06 * S], {
        role: 'lure_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-28, 28], z: [-22, 22] },
        idleMotion: { swayAmpDeg: 8, swayHz: 0.65 }
    }));

    let corePivot = null;
    if (lureStyle === 'lantern_esca') {
        const stalkGeo = makeTaperedTube(
            [[0, -0.025 * S, 0], [0, 0.20 * S, 0.15 * S], [0, 0.26 * S, 0.36 * S], [0, 0.16 * S, 0.49 * S]],
            [0.020 * S, 0.014 * S, 0.010 * S, 0.007 * S], 14, 7
        );
        lurePivot.add(makeMesh('angler_lure_stalk', stalkGeo, matArmor));
        stalkGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.006 * S], [0.032 * S, 0.028 * S], [0.012 * S, 0.046 * S], [0, 0.050 * S]], 8);
        const capMesh = makeMesh('angler_lure_cap', bakeConvexEdgeHighlight(makeFaceted(capGeo)), matMetal);
        capMesh.position.set(0, 0.145 * S, 0.49 * S);
        lurePivot.add(capMesh);
        capGeo.dispose();

        corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lurePivot, [0, 0.105 * S, 0.49 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
        }));
        const bulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBulb, 1)));
        corePivot.add(makeMesh('angler_esca_bulb', bulbGeo, matGlow, false));
        bulbGeo.dispose();

        for (let r = 0; r < 4; r++) {
            const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const ribGeo = makeTaperedTube(
                [[cx * 0.026 * S, 0.045 * S, cz * 0.026 * S], [cx * 0.056 * S, 0, cz * 0.056 * S], [cx * 0.018 * S, -0.054 * S, cz * 0.018 * S]],
                [0.006 * S, 0.005 * S, 0.004 * S], 8, 5
            );
            corePivot.add(makeMesh(`angler_lure_rib_${r + 1}`, ribGeo, matBone));
            ribGeo.dispose();
        }
        for (const sgn of [-1, 1]) {
            const filGeo = makeTaperedTube(
                [[sgn * 0.012 * S, -0.038 * S, 0], [sgn * 0.024 * S, -0.095 * S, -0.012 * S], [sgn * 0.014 * S, -0.145 * S, -0.028 * S]],
                [0.006 * S, 0.004 * S, 0.002 * S], 7, 4
            );
            corePivot.add(makeMesh(`angler_lure_filament_${sgn > 0 ? 'l' : 'r'}`, filGeo, matGlow, false));
            filGeo.dispose();
        }
    } else if (lureStyle === 'twin_tendril') {
        const baseGeo = makeLatheProfile([[0, -0.025 * S], [0.028 * S, -0.01 * S], [0.022 * S, 0.045 * S], [0, 0.058 * S]], 7);
        lurePivot.add(makeMesh('angler_lure_base', bakeConvexEdgeHighlight(makeFaceted(baseGeo)), matArmor));
        baseGeo.dispose();

        corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lurePivot, [0, 0.16 * S, 0.44 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tGeo = makeTaperedTube(
                [[0, 0.02 * S, 0], [sgn * 0.09 * S, 0.21 * S, 0.16 * S], [sgn * 0.14 * S, 0.25 * S, 0.34 * S], [sgn * 0.10 * S, 0.16 * S, 0.44 * S]],
                [0.016 * S, 0.012 * S, 0.009 * S, 0.006 * S], 12, 6
            );
            lurePivot.add(makeMesh(`angler_twin_stalk_${tag}`, tGeo, matArmor));
            tGeo.dispose();

            const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBulb * 0.82, 1)));
            const orb = makeMesh(`angler_twin_esca_${tag}`, orbGeo, matGlow, false);
            orb.position.set(sgn * 0.10 * S, 0, 0);
            corePivot.add(orb);
            orbGeo.dispose();
        }
    } else {
        // crown_spine: swept-back armored dorsal crest with 3 graduated glowing spine tips
        corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lurePivot, [0, 0.08 * S, -0.06 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
        }));
        for (let c = 0; c < 3; c++) {
            const hC = (0.18 - c * 0.035) * S;
            const zC = (0.04 - c * 0.075) * S;
            const cGeo = makeTaperedTube(
                [[0, -0.02 * S, zC], [0, hC * 0.62, zC - 0.04 * S], [0, hC, zC - 0.11 * S]],
                [0.018 * S, 0.012 * S, 0.005 * S], 8, 5
            );
            lurePivot.add(makeMesh(`angler_crown_spine_${c + 1}`, cGeo, matBone));
            cGeo.dispose();

            const tipGeo = makeFaceted(new THREE.OctahedronGeometry((0.022 - c * 0.003) * S, 0));
            const tip = makeMesh(`angler_crown_tip_${c + 1}`, tipGeo, matGlow, false);
            tip.position.set(0, hC - 0.08 * S, zC - 0.05 * S);
            corePivot.add(tip);
            tipGeo.dispose();
        }
    }

    // Dorsal, Pectoral, Pelvic & Anal Fins
    buildCreatureFin('angler_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: 0.22 * S, zEnd: -0.34 * S,
        finSpan: L.finSpan * 0.64, sweepBack: 0.24 * S, rayMat: matGlow, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.28, sgn * (112 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        const lobeGeo = makeLatheProfile([[0, -0.015 * S], [0.046 * S, 0], [0.036 * S, 0.052 * S], [0, 0.064 * S]], 8);
        const lobe = makeMesh(`angler_fin_lobe_${side}`, lobeGeo, matBody);
        lobe.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        finPivot.add(lobe);
        lobeGeo.dispose();

        buildCreatureFin(`angler_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.13 * S, zEnd: -0.14 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, rayMat: matBone, parent: finPivot
        });

        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.22, sgn * (142 * Math.PI / 180), -0.015 * S);
        const pelvGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.055 * S, -0.048 * S, -0.065 * S], [sgn * 0.085 * S, -0.062 * S, -0.14 * S]],
            [0.018 * S, 0.013 * S, 0.005 * S], 8, 5, { profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0] }
        );
        const pelv = makeMesh(`angler_pelvic_fin_${side}`, pelvGeo, matFin);
        pelv.position.set(pelvPt[0], pelvPt[1], pelvPt[2]);
        bodyPivot.add(pelv);
        pelvGeo.dispose();
    }

    const analPt = torsoSpec.evalAtZ(-L.halfL * 0.56);
    const analGeo = makeTaperedTube(
        [[0, analPt.botY + 0.025 * S, -L.halfL * 0.56], [0, analPt.botY - 0.075 * S, -L.halfL * 0.72], [0, analPt.botY - 0.115 * S, -L.halfL * 0.88]],
        [0.026 * S, 0.020 * S, 0.007 * S], 8, 5, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, -1] }
    );
    bodyPivot.add(makeMesh('angler_anal_fin', analGeo, matFin));
    analGeo.dispose();

    // Skinned Propulsion Tail + Caudal Fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'angler_tail',
        length: L.tailLen, rMid: 0.084 * S, rTip: 0.034 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }
    buildCreatureFin('angler_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.13 * S, zEnd: -0.13 * S,
        finSpan: L.finSpan * 0.76, sweepBack: 0.26 * S, embed: 0.028 * S, rayMat: matGlow, parent: tailRes.tipBone
    });

    // Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.74], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('lure_fx', corePivot || lurePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(bodyPivot, { name: 'col_angler_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_angler_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}