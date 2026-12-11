// Asset: spiked_orc_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield / orc_monster) | Rig: handheld_showcase
// Pivot: grip-center [0,0,0] | Shield face: +Z | Rear forearm straps & pad: -Z

export const meta = {
    id: 'spiked_orc_shield',
    name: 'Spiked Orc Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'bash_spiked', 'energy_core'],
    sceneTags: ['shield', 'orc', 'spiked', 'barbaric', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.50, max: 0.78, step: 0.04 },
        spikeLength: { type: 'number', group: 'proportion', default: 0.14, min: 0.08, max: 0.22, step: 0.02 },
        hasWarTrophies: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironjaw War Shield', values: { rarity: 'epic', accentColor: '', shieldWidth: 0.64, spikeLength: 0.14, hasWarTrophies: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Buckler', values: { rarity: 'rare', accentColor: '', shieldWidth: 0.50, spikeLength: 0.08, hasWarTrophies: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Warchief Bulwark', values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.78, spikeLength: 0.22, hasWarTrophies: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Fury Shield', values: { rarity: 'epic', accentColor: '#FF5A1F', shieldWidth: 0.66, spikeLength: 0.16, hasWarTrophies: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Breaker Slab', values: { rarity: 'legendary', accentColor: '#D9381E', shieldWidth: 0.72, spikeLength: 0.20, hasWarTrophies: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orc_cleaver_axe', 'orc_war_helm', 'orc_grunt_warrior', 'ironbound_war_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.50, 0.78, 0.64);
    const spikeLength = clamp(options.spikeLength, 0.08, 0.22, 0.14);
    const hasWarTrophies = options.hasWarTrophies !== undefined ? Boolean(options.hasWarTrophies) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldWidth, spikeLength, hasWarTrophies, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4726', iron: '#454C56', spike: '#8E99A8', brass: '#B68A4A', leather: '#523420', bone: '#DDD2BC', cloth: '#7A322E', glow: '#FF7A29' },
        epic: { wood: '#5C3A21', iron: '#3A414A', spike: '#A6B2BF', brass: '#C99642', leather: '#4A2E1B', bone: '#E4D8C0', cloth: '#9E2A2B', glow: '#FF5A1F' },
        legendary: { wood: '#4C2E1B', iron: '#2F343D', spike: '#C4D0DC', brass: '#D4A24C', leather: '#3F2516', bone: '#EFE5CE', cloth: '#B8252A', glow: '#FF3B1F' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shieldW: shieldWidth * S,
        shieldH: shieldWidth * 1.26 * S,
        coreThick: 0.046 * S,
        coreZ: 0.098 * S,
        backZ: 0.075 * S,
        frontZ: 0.121 * S,
        gripLen: 0.19 * S,
        rGrip: 0.022 * S,
        rBoss: shieldWidth * 0.22 * S,
        bossH: 0.056 * S,
        rCore: 0.044 * S,
        spikeLen: spikeLength * S,
        rSpikeBase: 0.026 * S,
        rRivet: 0.013 * S,
        crestW: shieldWidth * 0.30 * S,
        crestH: shieldWidth * 0.22 * S,
        hasWarTrophies
    });

    const matWood = makeMat('mat_shield_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset });
    const matSpike = makeMat('mat_shield_spike', 'metal_hardware', { color: pal.spike, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_shield_bone', 'organic_skin', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_shield_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_spike) matByName.mat_shield_spike.color.set(p.spike);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_bone) matByName.mat_shield_bone.color.set(p.bone);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_ember) {
            matByName.mat_shield_ember.color.set(g);
            setDayEmissive(matByName.mat_shield_ember, g, 0.30);
            setNightEmissive(matByName.mat_shield_ember, g, 1.55);
        }
    });

    // 1. Primary Asymmetric Orc Timber Core (+Z front face)
    const hw = L.shieldW * 0.5;
    const hh = L.shieldH * 0.5;
    const bodyPts = [
        [-hw * 0.86, hh * 0.90],
        [-hw * 0.32, hh],
        [hw * 0.28, hh * 0.98],
        [hw * 0.82, hh * 0.84],
        [hw * 0.72, hh * 0.56],
        [hw * 0.96, hh * 0.40],
        [hw, -hh * 0.14],
        [hw * 0.76, -hh * 0.66],
        [0, -hh],
        [-hw * 0.78, -hh * 0.64],
        [-hw, -hh * 0.10],
        [-hw * 0.94, hh * 0.48]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.coreThick, 0.010 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.10);
    const shieldBody = markNamedPart(makeMesh('shield_timber_core', bodyGeo, matWood));
    shieldBody.position.set(0, 0, L.coreZ);
    animGroup.add(shieldBody);
    bodyGeo.dispose();

    // Raised vertical oak plank slats on +Z face (stepped proud, zero coplanar overlap)
    const plankSpecs = [
        { x: -hw * 0.44, w: L.shieldW * 0.24, h: L.shieldH * 0.78, zOff: 0.009 * S },
        { x: 0, w: L.shieldW * 0.26, h: L.shieldH * 0.86, zOff: 0.011 * S },
        { x: hw * 0.44, w: L.shieldW * 0.24, h: L.shieldH * 0.74, zOff: 0.008 * S }
    ];
    for (const [idx, p] of plankSpecs.entries()) {
        const pGeo = makeRoundedBox(p.w, p.h, 0.024 * S, 0.007 * S, 2, 2.3);
        const plank = makeMesh(`shield_plank_${idx + 1}`, pGeo, matWood);
        plank.position.set(p.x, -0.01 * S, L.frontZ + p.zOff - 0.006 * S);
        animGroup.add(plank);
        pGeo.dispose();
    }

    // 2. Forged Dark Iron Perimeter Rim Plates & Cross-Bands
    const rimSpecs = [
        { name: 'shield_rim_top', pos: [-0.01 * S, hh * 0.91, L.coreZ + 0.005 * S], rotZ: -0.04, size: [L.shieldW * 0.72, 0.068 * S, L.coreThick + 0.024 * S] },
        { name: 'shield_rim_left_up', pos: [-hw * 0.88, hh * 0.30, L.coreZ + 0.004 * S], rotZ: 0.12, size: [0.068 * S, L.shieldH * 0.44, L.coreThick + 0.022 * S] },
        { name: 'shield_rim_left_low', pos: [-hw * 0.74, -hh * 0.44, L.coreZ + 0.004 * S], rotZ: 0.48, size: [0.068 * S, L.shieldH * 0.44, L.coreThick + 0.022 * S] },
        { name: 'shield_rim_right_up', pos: [hw * 0.86, hh * 0.22, L.coreZ + 0.004 * S], rotZ: -0.10, size: [0.068 * S, L.shieldH * 0.38, L.coreThick + 0.022 * S] },
        { name: 'shield_rim_right_low', pos: [hw * 0.74, -hh * 0.44, L.coreZ + 0.004 * S], rotZ: -0.48, size: [0.068 * S, L.shieldH * 0.44, L.coreThick + 0.022 * S] },
        { name: 'shield_rim_bottom', pos: [0, -hh * 0.86, L.coreZ + 0.006 * S], rotZ: 0, size: [0.14 * S, 0.11 * S, L.coreThick + 0.028 * S] }
    ];
    for (const r of rimSpecs) {
        const rGeo = bakeConvexEdgeHighlight(makeRoundedBox(r.size[0], r.size[1], r.size[2], 0.014 * S, 2, 2.5), 0.14);
        const rMesh = markNamedPart(makeMesh(r.name, rGeo, matIron));
        rMesh.position.set(r.pos[0], r.pos[1], r.pos[2]);
        rMesh.rotation.z = r.rotZ;
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    // Front heavy iron cross-straps
    for (const [idx, yBand] of [-hh * 0.34, hh * 0.08].entries()) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.84, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5), 0.14);
        const band = makeMesh(`shield_front_band_${idx + 1}`, bandGeo, matIron);
        band.position.set(0, yBand, L.frontZ + 0.015 * S);
        band.rotation.z = idx === 0 ? 0.05 : -0.04;
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 3. Central Armored War Boss, Claw Cage & Volcanic Ember Core (core_pivot)
    const bossY = -0.03 * S;
    const bossRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.12, 0],
        [L.rBoss * 1.06, 0.016 * S],
        [L.rBoss * 0.86, L.bossH * 0.85],
        [L.rBoss * 0.62, L.bossH],
        [L.rBoss * 0.42, L.bossH * 0.65],
        [0, L.bossH * 0.52]
    ], 12, null, 38), 0.15);
    const bossMesh = markNamedPart(makeMesh('shield_war_boss', bossRingGeo, matIron));
    bossMesh.position.set(0, bossY, L.frontZ + 0.010 * S);
    bossMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bossMesh);
    bossRingGeo.dispose();

    const brassTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 0.78, 0],
        [L.rBoss * 0.78, 0.012 * S],
        [L.rBoss * 0.58, 0.018 * S],
        [0, 0.014 * S]
    ], 12, null, 35), 0.14);
    const bossTrim = makeMesh('shield_boss_bezel', brassTrimGeo, matBrass);
    bossTrim.position.set(0, bossY, L.frontZ + L.bossH * 0.76);
    bossTrim.rotation.x = Math.PI * 0.5;
    animGroup.add(bossTrim);
    brassTrimGeo.dispose();

    // 4 Iron Claws framing the volcanic core
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, 0], [0.016 * S, 0], [0.012 * S, 0.048 * S], [0, 0.068 * S], [-0.012 * S, 0.048 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const claw = makeMesh(`shield_boss_claw_${i + 1}`, clawGeo, matSpike);
        claw.position.set(Math.cos(ang) * L.rBoss * 0.56, bossY + Math.sin(ang) * L.rBoss * 0.56, L.frontZ + L.bossH * 0.88);
        claw.rotation.z = ang + Math.PI * 0.5;
        claw.rotation.x = 0.28;
        animGroup.add(claw);
        clawGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bossY, L.frontZ + L.bossH + 0.026 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('shield_ember_core', coreGeo, matEmber, false));
    coreGeo.dispose();

    // 4. Forged Iron Spikes (Perimeter + Boss Ring)
    const upVec = new THREE.Vector3(0, 1, 0);
    const makeSpikeGeo = (len, rBase) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rBase * 1.24, 0],
        [rBase * 1.24, 0.016 * S],
        [rBase * 0.92, 0.024 * S],
        [rBase * 0.56, len * 0.58],
        [0.004 * S, len],
        [0, len]
    ], 6)), 0.16);

    const rimSpikeGeo = makeSpikeGeo(L.spikeLen, L.rSpikeBase);
    const rimSpikePlacements = [
        { pos: [-hw * 0.56, hh * 0.88, L.coreZ + 0.014 * S], dir: [-0.45, 0.82, 0.35] },
        { pos: [hw * 0.52, hh * 0.84, L.coreZ + 0.014 * S], dir: [0.42, 0.82, 0.38] },
        { pos: [-hw * 0.90, hh * 0.16, L.coreZ + 0.014 * S], dir: [-0.90, 0.15, 0.40] },
        { pos: [hw * 0.88, hh * 0.12, L.coreZ + 0.014 * S], dir: [0.90, 0.12, 0.42] },
        { pos: [-hw * 0.66, -hh * 0.58, L.coreZ + 0.014 * S], dir: [-0.62, -0.68, 0.38] },
        { pos: [hw * 0.66, -hh * 0.58, L.coreZ + 0.014 * S], dir: [0.62, -0.68, 0.38] },
        { pos: [0, -hh * 0.90, L.coreZ + 0.016 * S], dir: [0, -0.92, 0.38] }
    ];
    for (const [idx, sp] of rimSpikePlacements.entries()) {
        const spike = makeMesh(`shield_rim_spike_${idx + 1}`, rimSpikeGeo, matSpike);
        spike.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        const dVec = new THREE.Vector3(sp.dir[0], sp.dir[1], sp.dir[2]).normalize();
        spike.quaternion.setFromUnitVectors(upVec, dVec);
        animGroup.add(spike);
    }
    rimSpikeGeo.dispose();

    const bossSpikeGeo = makeSpikeGeo(L.spikeLen * 0.72, L.rSpikeBase * 0.78);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const bx = Math.cos(ang) * L.rBoss * 0.94;
        const by = bossY + Math.sin(ang) * L.rBoss * 0.94;
        const bSpike = makeMesh(`shield_boss_spike_${i + 1}`, bossSpikeGeo, matSpike);
        bSpike.position.set(bx, by, L.frontZ + 0.022 * S);
        const bDir = new THREE.Vector3(Math.cos(ang) * 0.42, Math.sin(ang) * 0.42, 0.90).normalize();
        bSpike.quaternion.setFromUnitVectors(upVec, bDir);
        animGroup.add(bSpike);
    }
    bossSpikeGeo.dispose();

    // Chunky domed brass rivets around rim & bands
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-hw * 0.30, hh * 0.90, L.frontZ + 0.020 * S],
        [hw * 0.28, hh * 0.89, L.frontZ + 0.020 * S],
        [-hw * 0.78, hh * 0.46, L.frontZ + 0.018 * S],
        [hw * 0.76, hh * 0.38, L.frontZ + 0.018 * S],
        [-hw * 0.72, -hh * 0.22, L.frontZ + 0.018 * S],
        [hw * 0.72, -hh * 0.22, L.frontZ + 0.018 * S],
        [-hw * 0.34, -hh * 0.34, L.frontZ + 0.024 * S],
        [hw * 0.34, -hh * 0.34, L.frontZ + 0.024 * S]
    ];
    for (const [idx, rc] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_rivet_${idx + 1}`, rivetGeo, matBrass);
        riv.position.set(rc[0], rc[1], rc[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 5. Upper Heraldic Orc War-Sigil Plate + 512px Canvas Decal
    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crestW, L.crestH, 0.018 * S, 0.006 * S, 2, 2.4), 0.12);
    const crestPlate = markNamedPart(makeMesh('shield_crest_plate', crestPlateGeo, matIron));
    crestPlate.position.set(0, hh * 0.56, L.frontZ + 0.018 * S);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_shield_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        // Orc war-fang tribal emblem
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.26);
        ctx2d.lineTo(w * 0.82, h * 0.26);
        ctx2d.lineTo(w * 0.70, h * 0.76);
        ctx2d.lineTo(w * 0.30, h * 0.76);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.bone;
        for (const [fx, fw] of [[0.28, 0.14], [0.43, 0.14], [0.58, 0.14]]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * fx, h * 0.74);
            ctx2d.lineTo(w * (fx + fw * 0.5), h * 0.34);
            ctx2d.lineTo(w * (fx + fw), h * 0.74);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('shield_orc_war_sigil', crestPlate, sigilMat, [L.crestW * 0.86, L.crestH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Rear (-Z) Ergonomics: Iron Cross-Battens, Grip Handle at [0,0,0], Forearm Cushion & Straps
    for (const [idx, yBar] of [-hh * 0.38, hh * 0.36].entries()) {
        const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.78, 0.044 * S, 0.020 * S, 0.006 * S, 2, 2.4), 0.10);
        const batten = makeMesh(`shield_back_batten_${idx + 1}`, battenGeo, matIron);
        batten.position.set(0, yBar, L.backZ - 0.004 * S);
        animGroup.add(batten);
        battenGeo.dispose();
    }

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matBrass }, {
        scale: S * 0.88, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip_handle'
    });
    gripRes.group.position.set(0, 0, 0);
    animGroup.add(markNamedPart(gripRes.group));

    // Steel U-brackets anchoring the grip at [0,0,0] firmly into the rear shield face
    for (const [idx, sy] of [-1, 1].entries()) {
        const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, L.backZ + 0.024 * S, 0.007 * S, 2, 2.4), 0.12);
        const brk = makeMesh(`shield_grip_bracket_${idx + 1}`, brkGeo, matIron);
        brk.position.set(0, sy * (L.gripLen * 0.50), (L.backZ + 0.008 * S) * 0.5);
        animGroup.add(brk);
        brkGeo.dispose();
    }

    // Thick quilted forearm pad on -X rear face
    const padGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.030 * S, 0.012 * S, 2, 2.3);
    const armPad = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matLeather));
    armPad.position.set(-hw * 0.44, 0, L.backZ - 0.012 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    // Dual arched leather forearm straps + brass buckles
    for (const [idx, sy] of [-0.075 * S, 0.075 * S].entries()) {
        const strapPts = [
            [-hw * 0.66, sy, L.backZ + 0.008 * S],
            [-hw * 0.64, sy, L.backZ - 0.056 * S],
            [-hw * 0.44, sy, L.backZ - 0.088 * S],
            [-hw * 0.24, sy, L.backZ - 0.056 * S],
            [-hw * 0.22, sy, L.backZ + 0.008 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 12, 6, {
            profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0], capEnds: true
        });
        const strap = makeMesh(`shield_arm_strap_${idx + 1}`, strapGeo, matLeather);
        animGroup.add(strap);
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.14);
        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matBrass);
        buckle.position.set(-hw * 0.44, sy, L.backZ - 0.090 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    // 7. Optional Structure Knob: Asymmetric Bone Tusks & Skinned War-Totem Tassel
    if (L.hasWarTrophies) {
        const tuskConfigs = [
            {
                name: 'shield_tusk_upper_l',
                pts: [
                    [-hw * 0.64, hh * 0.64, L.frontZ - 0.004 * S],
                    [-hw * 0.88, hh * 0.74, L.frontZ + 0.048 * S],
                    [-hw * 1.06, hh * 0.94, L.frontZ + 0.092 * S],
                    [-hw * 0.96, hh * 1.12, L.frontZ + 0.118 * S]
                ],
                clampPos: [-hw * 0.70, hh * 0.66, L.frontZ + 0.016 * S],
                clampRotZ: 0.42
            },
            {
                name: 'shield_tusk_lower_r',
                pts: [
                    [hw * 0.56, -hh * 0.48, L.frontZ - 0.004 * S],
                    [hw * 0.82, -hh * 0.42, L.frontZ + 0.052 * S],
                    [hw * 0.98, -hh * 0.22, L.frontZ + 0.094 * S],
                    [hw * 0.92, -hh * 0.04, L.frontZ + 0.115 * S]
                ],
                clampPos: [hw * 0.62, -hh * 0.46, L.frontZ + 0.016 * S],
                clampRotZ: -0.36
            }
        ];
        for (const [idx, tc] of tuskConfigs.entries()) {
            const tuskGeo = bakeConvexEdgeHighlight(makeTaperedTube(tc.pts, [0.028 * S, 0.022 * S, 0.013 * S, 0.003 * S], 12, 8, {
                profile: 'round', capEnds: true
            }), 0.10);
            const tusk = markNamedPart(makeMesh(tc.name, tuskGeo, matBone));
            animGroup.add(tusk);
            tuskGeo.dispose();

            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.054 * S, 0.010 * S, 2, 2.4), 0.14);
            const clampMesh = makeMesh(`shield_tusk_clamp_${idx + 1}`, clampGeo, matBrass);
            clampMesh.position.set(tc.clampPos[0], tc.clampPos[1], tc.clampPos[2]);
            clampMesh.rotation.z = tc.clampRotZ;
            animGroup.add(clampMesh);
            clampGeo.dispose();
        }

        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
        const trophyRing = makeMesh('shield_trophy_ring', ringGeo, matIron);
        trophyRing.position.set(-hw * 0.46, -hh * 0.72, L.coreZ);
        animGroup.add(trophyRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [-hw * 0.46, -hh * 0.74, L.coreZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('shield_war_tassel', [
            [0, 0, 0],
            [-0.012 * S, -0.072 * S, 0.008 * S],
            [-0.020 * S, -0.148 * S, 0.014 * S]
        ], [0.022 * S, 0.032 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, bossY, L.frontZ + L.bossH + L.rCore + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}