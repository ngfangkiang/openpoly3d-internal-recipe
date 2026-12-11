// Asset: steel_flail | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky medieval steel flail with articulated chain, spiked head, and optional flanged handguard.

export const meta = {
    id: 'steel_flail',
    name: 'Steel Flail',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_chain', 'heavy_impact'],
    sceneTags: ['weapon', 'flail', 'morningstar', 'steel', 'medieval', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tempered_steel', options: ['tempered_steel', 'dark_iron', 'gilded_knight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.44, max: 0.68, step: 0.04 },
        headRadius: { type: 'number', group: 'proportion', default: 0.112, min: 0.09, max: 0.14, step: 0.01 },
        hasHandGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Knight Flail', values: { finish: 'tempered_steel', accentColor: '', shaftLength: 0.54, headRadius: 0.112, hasHandGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Raiding Flail', values: { finish: 'dark_iron', accentColor: '', shaftLength: 0.44, headRadius: 0.092, hasHandGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Flail', values: { finish: 'gilded_knight', accentColor: '', shaftLength: 0.68, headRadius: 0.140, hasHandGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Forge Flail', values: { finish: 'dark_iron', accentColor: '#FF6B1A', shaftLength: 0.58, headRadius: 0.118, hasHandGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brutal Wrecker', values: { finish: 'tempered_steel', accentColor: '#00E5FF', shaftLength: 0.50, headRadius: 0.132, hasHandGuard: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'heavy_war_mace', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tempered_steel', 'dark_iron', 'gilded_knight'], 'tempered_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.44, 0.68, 0.54);
    const headRadius = clamp(options.headRadius, 0.09, 0.14, 0.112);
    const hasHandGuard = options.hasHandGuard !== undefined ? Boolean(options.hasHandGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, headRadius, hasHandGuard, nightMode, scale: S });

    const rarityMap = { dark_iron: 'rare', tempered_steel: 'epic', gilded_knight: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic' });

    const PALETTES = {
        tempered_steel: { steel: '#C2CDD8', iron: '#3A414A', brass: '#D4A24C', wood: '#7A5230', grip: '#4E3320', tassel: '#C93B4B', glow: '#FF9E2C' },
        dark_iron: { steel: '#8B95A3', iron: '#2A3038', brass: '#A67C46', wood: '#5A3A24', grip: '#35251C', tassel: '#2F6FD6', glow: '#FF6B1A' },
        gilded_knight: { steel: '#DCE4EC', iron: '#3D4450', brass: '#E2B454', wood: '#8C5B32', grip: '#5C3922', tassel: '#B82E3E', glow: '#FFD166' }
    };
    const pal = PALETTES[finish] || PALETTES.tempered_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.026 * S,
        shaftTopY: shaftLength * S,
        rShaftBot: 0.025 * S,
        rShaftTop: 0.032 * S,
        rHead: headRadius * S,
        spikeLen: headRadius * 0.44 * S,
        rSpikeBase: headRadius * 0.23 * S,
        rLink: 0.024 * S,
        rLinkTube: 0.0085 * S,
        linkPitch: 0.042 * S,
        linkCount: 5,
        guardSpanZ: 0.21 * S,
        guardThickX: 0.058 * S,
        hasHandGuard
    });

    const matSteel = makeMat('mat_flail_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_flail_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_flail_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_flail_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_flail_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_flail_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_flail_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tempered_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flail_steel) matByName.mat_flail_steel.color.set(p.steel);
        if (matByName.mat_flail_iron) matByName.mat_flail_iron.color.set(p.iron);
        if (matByName.mat_flail_brass) matByName.mat_flail_brass.color.set(p.brass);
        if (matByName.mat_flail_wood) matByName.mat_flail_wood.color.set(p.wood);
        if (matByName.mat_flail_grip) matByName.mat_flail_grip.color.set(p.grip);
        if (matByName.mat_flail_tassel) matByName.mat_flail_tassel.color.set(p.tassel);
        if (matByName.mat_flail_core) {
            matByName.mat_flail_core.color.set(g);
            setDayEmissive(matByName.mat_flail_core, g, 0.28);
            setNightEmissive(matByName.mat_flail_core, g, 1.5);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftStartY = gripRes.topY - 0.015 * S;
    const shaftH = Math.max(0.18 * S, L.shaftTopY - shaftStartY);
    const shaftGeo = makeLatheProfile([
        [0, shaftStartY],
        [L.rShaftBot, shaftStartY],
        [L.rShaftBot * 1.04, shaftStartY + shaftH * 0.25],
        [L.rShaftTop * 0.96, shaftStartY + shaftH * 0.72],
        [L.rShaftTop, L.shaftTopY],
        [0, L.shaftTopY]
    ], 12, null, 35);
    const shaftMesh = markNamedPart(makeMesh('flail_haft_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 6, 5);
    const ferruleFracs = [0.06, 0.50, 0.88];
    for (const [idx, frac] of ferruleFracs.entries()) {
        const fy = shaftStartY + shaftH * frac;
        const rLocal = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * frac;
        const rBand = rLocal + (idx === 2 ? 0.009 * S : 0.006 * S);
        const hBand = idx === 2 ? 0.044 * S : 0.028 * S;
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hBand * 0.5],
            [rLocal, -hBand * 0.5],
            [rBand, -hBand * 0.34],
            [rBand * 1.06, 0],
            [rBand, hBand * 0.34],
            [rLocal, hBand * 0.5],
            [0, hBand * 0.5]
        ], 12, null, 32), 0.12);
        const fMesh = makeMesh(`flail_shaft_ferrule_${idx + 1}`, fGeo, idx === 1 ? matIron : matBrass);
        fMesh.position.set(0, fy, 0);
        animGroup.add(fMesh);
        fGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`flail_ferrule_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (rBand * 1.02), fy, 0);
            animGroup.add(riv);
        }
    }

    const langetH = shaftH * 0.62;
    const langetY = L.shaftTopY - langetH * 0.5 - 0.012 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetH, 0.022 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`flail_shaft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaftTop * 0.92), langetY, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    if (L.hasHandGuard) {
        const guardY = gripRes.topY + 0.012 * S;
        const hz = L.guardSpanZ * 0.5;
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hz, 0.022 * S], [-hz * 0.65, -0.022 * S], [0, -0.032 * S],
            [hz * 0.65, -0.022 * S], [hz, 0.022 * S], [hz * 0.82, 0.044 * S],
            [hz * 0.30, 0.028 * S], [0, 0.046 * S], [-hz * 0.30, 0.028 * S], [-hz * 0.82, 0.044 * S]
        ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const guardMesh = markNamedPart(makeMesh('flail_hand_guard', guardGeo, matSteel));
        guardMesh.position.set(0, guardY, 0);
        animGroup.add(guardMesh);
        guardGeo.dispose();

        const bowPts = [
            [0, guardY + 0.006 * S, hz * 0.78],
            [0, guardY - 0.045 * S, hz * 1.08],
            [0, -0.010 * S, hz * 1.12],
            [0, gripRes.pommelBottomY + 0.055 * S, hz * 0.86],
            [0, gripRes.pommelBottomY + 0.026 * S, 0.016 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.013 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.012 * S], 14, 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
        }), 0.12);
        const bowMesh = markNamedPart(makeMesh('flail_knuckle_bow', bowGeo, matIron));
        animGroup.add(bowMesh);
        bowGeo.dispose();

        const crestMat = makeCanvasDecal('mat_flail_crest', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.iron;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = pal.steel;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35 });
        mountSurfaceDecal('flail_guard_emblem', guardMesh, crestMat, [0.048 * S, 0.048 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const pomRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pomRing = makeMesh('flail_pommel_ring', pomRingGeo, matBrass);
        pomRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pomRing);
        pomRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('flail_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const yokeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.012 * S],
        [L.rShaftTop * 1.15, L.shaftTopY - 0.012 * S],
        [L.rShaftTop * 1.48, L.shaftTopY + 0.010 * S],
        [L.rShaftTop * 1.38, L.shaftTopY + 0.032 * S],
        [L.rShaftTop * 1.05, L.shaftTopY + 0.044 * S],
        [0, L.shaftTopY + 0.044 * S]
    ], 12, null, 30), 0.14);
    const yokeCollar = markNamedPart(makeMesh('flail_yoke_collar', yokeCollarGeo, matSteel));
    animGroup.add(yokeCollar);
    yokeCollarGeo.dispose();

    const yokeEyeY = L.shaftTopY + 0.072 * S;
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.018 * S], [0.024 * S, -0.018 * S],
        [0.020 * S, 0.048 * S], [0, 0.060 * S], [-0.020 * S, 0.048 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`flail_yoke_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
        ear.position.set(sx * 0.026 * S, L.shaftTopY + 0.036 * S, 0);
        animGroup.add(ear);
    }
    earGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.042 * S], [0.011 * S, -0.042 * S], [0.011 * S, -0.033 * S],
        [0.0075 * S, -0.033 * S], [0.0075 * S, 0.033 * S],
        [0.011 * S, 0.033 * S], [0.011 * S, 0.042 * S], [0, 0.042 * S]
    ], 10, null, 30);
    const swivelPin = markNamedPart(makeMesh('flail_yoke_pin', pinGeo, matBrass));
    swivelPin.position.set(0, yokeEyeY, 0);
    swivelPin.rotation.z = Math.PI * 0.5;
    animGroup.add(swivelPin);
    pinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.shaftTopY + 0.018 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.10);
    const coreGem = makeMesh('flail_yoke_core_gem', coreGemGeo, matCore, false);
    coreGem.position.set(0, 0, L.rShaftTop * 1.28);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', animGroup, [0, yokeEyeY, 0], {
        role: 'chain_swing', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-75, 75], z: [-75, 75] }
    }));
    const chainPoseOffset = makeOffsetGroup(chainPivot, 'chain_pose_offset', { rot: [-0.80, 0, 0] });

    const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 8, 12);
    linkGeo.scale(0.76, 1.32, 1.0);
    for (let i = 0; i < L.linkCount; i++) {
        const link = makeMesh(`flail_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matIron : matSteel);
        link.position.set(0, -(0.020 * S + i * L.linkPitch), 0);
        link.rotation.y = (i % 2) * (Math.PI * 0.5);
        chainPoseOffset.add(link);
    }
    linkGeo.dispose();

    const chainEndY = -(0.020 * S + (L.linkCount - 1) * L.linkPitch + 0.028 * S);
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', chainPoseOffset, [0, chainEndY, 0], {
        role: 'flail_head', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));

    const shackleGeo = new THREE.TorusGeometry(0.025 * S, 0.0085 * S, 8, 12);
    const shackleMesh = markNamedPart(makeMesh('flail_head_shackle', shackleGeo, matBrass));
    shackleMesh.position.set(0, -0.010 * S, 0);
    shackleMesh.rotation.y = Math.PI * 0.5;
    headPivot.add(shackleMesh);
    shackleGeo.dispose();

    const ballCenterY = -(0.022 * S + L.rHead);
    const headGroup = makeGroup('flail_head_assembly');
    headGroup.position.set(0, ballCenterY, 0);
    headPivot.add(headGroup);

    const ballPts = [];
    const latSteps = 10;
    for (let i = 0; i <= latSteps; i++) {
        const ang = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
        ballPts.push([Math.max(0, Math.cos(ang) * L.rHead), Math.sin(ang) * L.rHead]);
    }
    const ballGeo = bakeConvexEdgeHighlight(makeLatheProfile(ballPts, 14, null, 34), 0.14);
    const ballMesh = markNamedPart(makeMesh('flail_spiked_ball', ballGeo, matSteel));
    headGroup.add(ballMesh);
    ballGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rHead * 1.02, 0.011 * S, 8, 18);
    const bandEq = makeMesh('flail_head_band_equator', bandGeo, matIron);
    bandEq.rotation.x = Math.PI * 0.5;
    headGroup.add(bandEq);
    const bandMer = makeMesh('flail_head_band_meridian', bandGeo, matIron);
    bandMer.rotation.y = Math.PI * 0.5;
    headGroup.add(bandMer);
    bandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpikeBase * 1.18, 0],
        [L.rSpikeBase * 1.05, L.spikeLen * 0.18],
        [L.rSpikeBase * 0.58, L.spikeLen * 0.55],
        [0.004 * S, L.spikeLen],
        [0, L.spikeLen]
    ], 6, null, 28), 0.16);

    const spikeDirs = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        spikeDirs.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    }
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const elev = 0.72;
        spikeDirs.push(new THREE.Vector3(Math.cos(a) * Math.cos(elev), Math.sin(elev), Math.sin(a) * Math.cos(elev)));
        spikeDirs.push(new THREE.Vector3(Math.cos(a) * Math.cos(elev), -Math.sin(elev), Math.sin(a) * Math.cos(elev)));
    }
    spikeDirs.push(new THREE.Vector3(0, -1, 0));

    const upVec = new THREE.Vector3(0, 1, 0);
    for (const [idx, dir] of spikeDirs.entries()) {
        const spike = makeMesh(`flail_spike_${idx + 1}`, spikeGeo, idx === spikeDirs.length - 1 ? matBrass : matSteel);
        const embedR = L.rHead - 0.014 * S;
        spike.position.set(dir.x * embedR, dir.y * embedR, dir.z * embedR);
        spike.quaternion.setFromUnitVectors(upVec, dir);
        headGroup.add(spike);
    }
    spikeGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`flail_head_stud_${i + 1}`, rivetGeo, matBrass);
        const rStud = L.rHead * 1.06;
        stud.position.set(Math.cos(a) * rStud, 0, Math.sin(a) * rStud);
        headGroup.add(stud);
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', headPivot, [0, ballCenterY - L.rHead - L.spikeLen * 0.6, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([shaftMesh, gripRes.group, yokeCollar], {
        name: 'col_flail_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(headGroup, {
        name: 'col_flail_head', type: 'sphere', parentNode: headPivot, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}