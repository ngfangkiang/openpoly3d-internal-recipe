// Asset: goblin_war_camp | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi goblin war camp diorama with spiked hide pavilion, central cauldron bonfire,
// asymmetric lookout watchtower + skinned clan banner, curved log palisade, and weapon rack.

export const meta = {
    id: 'goblin_war_camp',
    name: 'Goblin War Camp',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['goblin', 'war_camp', 'orc', 'rts_base', 'tent', 'palisade', 'bonfire', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blood_tusk', options: ['blood_tusk', 'swamp_mire', 'ash_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        campRadius: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.3, step: 0.3 },
        hasWatchTower: { type: 'boolean', group: 'structure', default: true },
        hasSpikePalisade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Blood Tusk War Camp',
            values: { colorway: 'blood_tusk', accentColor: '', campRadius: 2.8, hasWatchTower: true, hasSpikePalisade: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Outpost',
            values: { colorway: 'swamp_mire', accentColor: '', campRadius: 2.4, hasWatchTower: false, hasSpikePalisade: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Iron Clan Stronghold',
            values: { colorway: 'ash_iron', accentColor: '', campRadius: 3.3, hasWatchTower: true, hasSpikePalisade: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Raid Bonfire',
            values: { colorway: 'blood_tusk', accentColor: '#FF6A1A', campRadius: 3.0, hasWatchTower: true, hasSpikePalisade: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fortified Stockade',
            values: { colorway: 'swamp_mire', accentColor: '#7DFF3A', campRadius: 2.7, hasWatchTower: false, hasSpikePalisade: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['goblin_raider_grunt', 'orc_siege_catapult', 'spiked_iron_war_axe', 'wooden_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blood_tusk', 'swamp_mire', 'ash_iron'], 'blood_tusk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const campRadius = clamp(options.campRadius, 2.4, 3.3, 2.8);
    const hasWatchTower = options.hasWatchTower !== undefined ? Boolean(options.hasWatchTower) : true;
    const hasSpikePalisade = options.hasSpikePalisade !== undefined ? Boolean(options.hasSpikePalisade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, campRadius, hasWatchTower, hasSpikePalisade, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        blood_tusk: {
            dirt: '#6B533E', mudRim: '#55473C', timber: '#6D482A', darkWood: '#4A2F1B',
            hide: '#A87B50', cloth: '#B83434', iron: '#3A414A', brass: '#CFA049',
            bone: '#E9DFC8', moss: '#4E8238', ember: '#FF7A1C', stew: '#6EEB34'
        },
        swamp_mire: {
            dirt: '#545944', mudRim: '#434B3D', timber: '#594833', darkWood: '#3D3222',
            hide: '#8C7A52', cloth: '#5B7C32', iron: '#384245', brass: '#B89B48',
            bone: '#E2DCC2', moss: '#3B6E3C', ember: '#FF9E2C', stew: '#8CFF2E'
        },
        ash_iron: {
            dirt: '#544E4C', mudRim: '#3F3C3E', timber: '#574334', darkWood: '#382B22',
            hide: '#8E7866', cloth: '#8E2B2B', iron: '#2F3640', brass: '#C99038',
            bone: '#E5DDD0', moss: '#5C6B42', ember: '#FF5A1F', stew: '#FFB82E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.blood_tusk;
    const emberHex = resolveHex(accentColor, pal.ember);
    const stewHex = resolveHex(accentColor, pal.stew);

    const L = strictLayout({
        S,
        rPlinth: campRadius * S,
        plinthH: 0.24 * S,
        padH: 0.04 * S,
        tentW: 2.35 * S,
        tentH: 1.55 * S,
        tentD: 1.95 * S,
        tentZ: -0.26 * campRadius * S,
        roofW: 2.82 * S,
        roofD: 2.48 * S,
        pitchH: 1.28 * S,
        roofThick: 0.14 * S,
        roofSag: 0.09 * S,
        fireX: 0.06 * S,
        fireZ: 0.34 * campRadius * S,
        rFireRing: 0.56 * S,
        rCauldron: 0.30 * S,
        towerX: -0.46 * campRadius * S,
        towerZ: -0.06 * campRadius * S,
        towerDeckY: 1.92 * S,
        towerW: 1.14 * S,
        rackX: 0.48 * campRadius * S,
        rackZ: 0.16 * campRadius * S,
        hasWatchTower: hasWatchTower ? 1 : 0,
        hasSpikePalisade: hasSpikePalisade ? 1 : 0
    });

    const matDirt = makeMat('mat_camp_dirt', 'stone_mineral', { color: pal.dirt, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_camp_stone', 'stone_mineral', { color: pal.mudRim, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matTimber = makeMat('mat_camp_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_camp_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.03 });
    const matHide = makeMat('mat_camp_hide', 'cloth_accent', { color: pal.hide, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_camp_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_camp_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_camp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal' });
    const matBone = makeMat('mat_camp_bone', 'organic_skin', { color: pal.bone, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matMoss = makeMat('mat_camp_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matEmber = makeMat('mat_camp_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.38,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matStew = makeMat('mat_camp_stew', 'emissive_core', {
        color: stewHex, roughness: 0.14, metalness: 0.06,
        emissive: stewHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: stewHex, dayEmissiveIntensity: 0.25,
        nightEmissive: stewHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blood_tusk;
        const eHex = rHex(applied.accentColor, p.ember);
        const sHex = rHex(applied.accentColor, p.stew);
        if (matByName.mat_camp_dirt) matByName.mat_camp_dirt.color.set(p.dirt);
        if (matByName.mat_camp_stone) matByName.mat_camp_stone.color.set(p.mudRim);
        if (matByName.mat_camp_timber) matByName.mat_camp_timber.color.set(p.timber);
        if (matByName.mat_camp_darkwood) matByName.mat_camp_darkwood.color.set(p.darkWood);
        if (matByName.mat_camp_hide) matByName.mat_camp_hide.color.set(p.hide);
        if (matByName.mat_camp_cloth) matByName.mat_camp_cloth.color.set(p.cloth);
        if (matByName.mat_camp_iron) matByName.mat_camp_iron.color.set(p.iron);
        if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
        if (matByName.mat_camp_bone) matByName.mat_camp_bone.color.set(p.bone);
        if (matByName.mat_camp_moss) matByName.mat_camp_moss.color.set(p.moss);
        if (matByName.mat_camp_ember) {
            matByName.mat_camp_ember.color.set(eHex);
            setDayEmissive(matByName.mat_camp_ember, eHex, 0.38);
            setNightEmissive(matByName.mat_camp_ember, eHex, 1.55);
        }
        if (matByName.mat_camp_stew) {
            matByName.mat_camp_stew.color.set(sHex);
            setDayEmissive(matByName.mat_camp_stew, sHex, 0.25);
            setNightEmissive(matByName.mat_camp_stew, sHex, 1.15);
        }
    });

    // 1. Stepped Diorama Earth Plinth (Watertight Lathe + Inset Courtyard Pad)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.02, 0],
        [L.rPlinth * 1.04, L.plinthH * 0.45],
        [L.rPlinth * 0.98, L.plinthH * 0.92],
        [L.rPlinth * 0.93, L.plinthH],
        [0, L.plinthH]
    ], 16, null, 38);
    const plinth = markNamedPart(makeMesh('camp_plinth', plinthGeo, matStone));
    animGroup.add(plinth);

    const yardGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.91, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.87, L.plinthH + L.padH],
        [0, L.plinthH + L.padH]
    ], 16, null, 35);
    const yardPad = makeMesh('camp_courtyard_dirt', yardGeo, matDirt);
    animGroup.add(yardPad);
    const groundY = L.plinthH + L.padH;

    // 2. Hero War Chief Hide Pavilion (Rear-Center, Facing +Z)
    const tentGroup = makeGroup('warchief_tent_group');
    animGroup.add(tentGroup);

    const tentBaseY = groundY - 0.02 * S;
    const tentBody = markNamedPart(makeMesh('warchief_tent_body', makeRoundedBox(L.tentW, L.tentH, L.tentD, 0.12 * S, 2, 2.35, 0.86), matHide));
    tentBody.position.set(0, tentBaseY + L.tentH * 0.5, L.tentZ);
    tentGroup.add(tentBody);

    const tentTrimBand = makeMesh('warchief_tent_dado', makeRoundedBox(L.tentW + 0.08 * S, 0.34 * S, L.tentD + 0.08 * S, 0.06 * S, 2, 2.4, 0.95), matCloth);
    tentTrimBand.position.set(0, tentBaseY + 0.17 * S, L.tentZ);
    tentGroup.add(tentTrimBand);

    const roofBaseY = tentBaseY + L.tentH - 0.08 * S;
    const tentRoof = markNamedPart(makeMesh('warchief_tent_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCloth));
    tentRoof.position.set(0, roofBaseY, L.tentZ);
    tentGroup.add(tentRoof);

    const gHalfD = L.tentD * 0.44;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.tentW * 0.42, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`warchief_tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matHide);
        g.position.set(sgn * (L.tentW * 0.40), roofBaseY, L.tentZ);
        tentGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeY = roofBaseY + L.pitchH + 0.05 * S;
    const ridgeBeam = makeMesh('warchief_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.4)), matDarkWood);
    ridgeBeam.position.set(0, ridgeY, L.tentZ);
    tentGroup.add(ridgeBeam);

    // Crossed tusk/bone roof spars & leather ridge patches
    const tuskGeo = makeTaperedTube([[0, 0, 0], [0.06 * S, 0.24 * S, 0.05 * S], [0.16 * S, 0.46 * S, 0.12 * S]], [0.065 * S, 0.045 * S, 0.012 * S], 8, 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const spar = makeMesh(`tent_tusk_spar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tuskGeo, matBone);
            spar.position.set(sx * (L.roofW * 0.44), ridgeY - 0.04 * S, L.tentZ + sz * 0.06 * S);
            spar.scale.set(sx, 1, sz);
            tentGroup.add(spar);
        }
    }
    tuskGeo.dispose();

    // Recessed Tent Entrance Alcove + Side Timber Posts + Clan War Shield Decal
    const doorZ = L.tentZ + L.tentD * 0.48;
    const tentDoor = markNamedPart(makeMesh('warchief_tent_entry', makeRecessedPanel(0.96 * S, 1.18 * S, 0.26 * S, 0.10 * S, 0.18 * S, 0.025 * S), matDarkWood));
    tentDoor.position.set(0, tentBaseY + 0.59 * S, doorZ + 0.04 * S);
    tentGroup.add(tentDoor);

    const flapGeo = makeRoundedBox(0.24 * S, 1.08 * S, 0.08 * S, 0.025 * S, 2, 2.4, 0.85);
    for (const sx of [-1, 1]) {
        const flap = makeMesh(`tent_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matCloth);
        flap.position.set(sx * 0.54 * S, tentBaseY + 0.56 * S, doorZ + 0.16 * S);
        flap.rotation.y = sx * -0.32;
        tentGroup.add(flap);
        makeStrutBetween(`tent_entry_post_${sx > 0 ? 'l' : 'r'}`, [sx * 0.62 * S, tentBaseY, doorZ + 0.24 * S], [sx * 0.56 * S, roofBaseY + 0.28 * S, doorZ + 0.12 * S], 0.075 * S, matTimber, { parent: tentGroup, embed: 0.03 * S });
    }
    flapGeo.dispose();

    const rShield = 0.34 * S;
    const shieldGeo = makeLatheProfile([
        [0, -0.04 * S],
        [rShield * 0.96, -0.04 * S],
        [rShield, 0.0],
        [rShield * 0.95, 0.05 * S],
        [0, 0.05 * S]
    ], 16, null, 40);
    const lintelShield = markNamedPart(makeMesh('warchief_clan_shield', shieldGeo, matIron));
    lintelShield.position.set(0, roofBaseY + 0.22 * S, doorZ + 0.22 * S);
    lintelShield.rotation.x = Math.PI * 0.5;
    tentGroup.add(lintelShield);

    const crestDecalMat = makeCanvasDecal('mat_goblin_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized goblin skull & twin tusks emblem
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.46, w * 0.24, h * 0.22, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#261C18';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.33, h * 0.42); ctx2d.lineTo(w * 0.46, h * 0.48); ctx2d.lineTo(w * 0.36, h * 0.52); ctx2d.closePath(); ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.67, h * 0.42); ctx2d.lineTo(w * 0.54, h * 0.48); ctx2d.lineTo(w * 0.64, h * 0.52); ctx2d.closePath(); ctx2d.fill();
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.62); ctx2d.lineTo(w * 0.24, h * 0.78); ctx2d.lineTo(w * 0.42, h * 0.68); ctx2d.closePath(); ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.66, h * 0.62); ctx2d.lineTo(w * 0.76, h * 0.78); ctx2d.lineTo(w * 0.58, h * 0.68); ctx2d.closePath(); ctx2d.fill();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('WAAAGH', w * 0.5, h * 0.88, w * 0.68);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('warchief_shield_decal', lintelShield, crestDecalMat, [rShield * 1.62, rShield * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: tentGroup
    });

    // Rear-3/4 Tent Buttresses & Rear Loot Crates (back_34 Polish)
    const tentBackZ = L.tentZ - L.tentD * 0.47;
    for (const sx of [-0.72 * S, 0.72 * S]) {
        makeStrutBetween(`tent_rear_buttress_${sx > 0 ? 'l' : 'r'}`, [sx, tentBaseY, tentBackZ - 0.32 * S], [sx * 0.92, tentBaseY + L.tentH * 0.78, tentBackZ + 0.06 * S], 0.07 * S, matTimber, { parent: tentGroup, embed: 0.03 * S });
    }
    const rearCrate = makeMesh('tent_rear_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.48 * S, 0.04 * S, 2, 2.4)), matTimber);
    rearCrate.position.set(0.12 * S, groundY + 0.21 * S, tentBackZ - 0.30 * S);
    rearCrate.rotation.y = 0.14;
    tentGroup.add(rearCrate);

    // 3. Central War Bonfire & Suspended Iron Stew Cauldron
    const fireGroup = makeGroup('camp_firepit_group');
    animGroup.add(fireGroup);

    const ashBedGeo = makeLatheProfile([
        [0, 0], [L.rFireRing * 0.96, 0], [L.rFireRing * 0.88, 0.055 * S], [0, 0.065 * S]
    ], 12, null, 35);
    const ashBed = makeMesh('firepit_ash_bed', ashBedGeo, matDarkWood);
    ashBed.position.set(L.fireX, groundY - 0.006 * S, L.fireZ);
    fireGroup.add(ashBed);

    const hearthStoneGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05 }));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.2;
        const st = makeMesh(`firepit_stone_${i + 1}`, hearthStoneGeo, matStone);
        st.position.set(L.fireX + Math.cos(ang) * L.rFireRing, groundY + 0.08 * S, L.fireZ + Math.sin(ang) * L.rFireRing);
        st.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        fireGroup.add(st);
    }
    hearthStoneGeo.dispose();

    // Crossed Firewood Logs & Ember Core
    const logGeo = makeRoundedBox(0.76 * S, 0.11 * S, 0.11 * S, 0.03 * S, 1, 2.3);
    for (let i = 0; i < 3; i++) {
        const log = makeMesh(`firepit_log_${i + 1}`, logGeo, matDarkWood);
        log.position.set(L.fireX, groundY + 0.08 * S + i * 0.028 * S, L.fireZ);
        log.rotation.set(0.08, (i / 3) * Math.PI + 0.35, 0.06);
        fireGroup.add(log);
    }
    logGeo.dispose();

    const emberCore = markNamedPart(makeMesh('firepit_ember_core', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 }), matEmber, false));
    emberCore.position.set(L.fireX, groundY + 0.16 * S, L.fireZ);
    fireGroup.add(emberCore);

    // Timber Tripod + Cast-Iron Cauldron + Bubbling Stew
    const tripodTopY = groundY + 1.28 * S;
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.55;
        const fx = L.fireX + Math.cos(ang) * (L.rFireRing + 0.24 * S);
        const fz = L.fireZ + Math.sin(ang) * (L.rFireRing + 0.24 * S);
        makeStrutBetween(`cauldron_tripod_leg_${i + 1}`, [fx, groundY - 0.02 * S, fz], [L.fireX, tripodTopY, L.fireZ], [0.055 * S, 0.038 * S], matTimber, { parent: fireGroup, embed: 0.03 * S });
    }
    const cauldronY = groundY + 0.44 * S;
    const cauldronGeo = makeLatheProfile([
        [0, 0],
        [L.rCauldron * 0.72, 0.02 * S],
        [L.rCauldron * 1.04, 0.16 * S],
        [L.rCauldron * 0.94, 0.34 * S],
        [L.rCauldron * 1.06, 0.40 * S],
        [L.rCauldron * 0.86, 0.40 * S],
        [0, 0.36 * S]
    ], 14, null, 38);
    const cauldron = markNamedPart(makeMesh('camp_stew_cauldron', cauldronGeo, matIron));
    cauldron.position.set(L.fireX, cauldronY, L.fireZ);
    fireGroup.add(cauldron);

    const stewGeo = makeLatheProfile([
        [0, 0], [L.rCauldron * 0.82, 0], [L.rCauldron * 0.78, 0.04 * S], [0, 0.05 * S]
    ], 12, null, 30);
    const stewMesh = makeMesh('camp_cauldron_stew', stewGeo, matStew, false);
    stewMesh.position.set(L.fireX, cauldronY + 0.36 * S, L.fireZ);
    fireGroup.add(stewMesh);

    makeStrutBetween('cauldron_hang_chain', [L.fireX, tripodTopY - 0.04 * S, L.fireZ], [L.fireX, cauldronY + 0.36 * S, L.fireZ], 0.022 * S, matIron, { parent: fireGroup, embed: 0.02 * S });

    // 4. Right-Flank Weapon Rack & Supply Stash (Always Present for Asymmetry)
    const rackGroup = makeGroup('weapon_rack_group');
    animGroup.add(rackGroup);

    const rackHalfW = 0.46 * S;
    for (const sx of [-1, 1]) {
        const px = L.rackX + sx * rackHalfW;
        makeStrutBetween(`rack_frame_f_${sx > 0 ? 'l' : 'r'}`, [px, groundY - 0.02 * S, L.rackZ + 0.24 * S], [px, groundY + 0.92 * S, L.rackZ], 0.045 * S, matTimber, { parent: rackGroup, embed: 0.025 * S });
        makeStrutBetween(`rack_frame_b_${sx > 0 ? 'l' : 'r'}`, [px, groundY - 0.02 * S, L.rackZ - 0.24 * S], [px, groundY + 0.92 * S, L.rackZ], 0.045 * S, matTimber, { parent: rackGroup, embed: 0.025 * S });
    }
    makeStrutBetween('rack_top_bar', [L.rackX - rackHalfW - 0.08 * S, groundY + 0.86 * S, L.rackZ], [L.rackX + rackHalfW + 0.08 * S, groundY + 0.86 * S, L.rackZ], 0.04 * S, matDarkWood, { parent: rackGroup, embed: 0.02 * S });
    makeStrutBetween('rack_mid_bar', [L.rackX - rackHalfW, groundY + 0.34 * S, L.rackZ + 0.14 * S], [L.rackX + rackHalfW, groundY + 0.34 * S, L.rackZ + 0.14 * S], 0.032 * S, matDarkWood, { parent: rackGroup, embed: 0.02 * S });

    // Twin Goblin Cleaver Spears on the Rack
    const spearBladeGeo = makeBeveledExtrude([[0, 0], [0.09 * S, 0.08 * S], [0.03 * S, 0.34 * S], [-0.07 * S, 0.20 * S], [-0.04 * S, 0.02 * S]], 0.03 * S, 0.008 * S, { cornerRadius: 0.008 * S });
    for (const [si, ox] of [-0.22 * S, 0.18 * S].entries()) {
        makeStrutBetween(`goblin_spear_shaft_${si + 1}`, [L.rackX + ox, groundY + 0.02 * S, L.rackZ + 0.22 * S], [L.rackX + ox, groundY + 1.18 * S, L.rackZ + 0.02 * S], 0.024 * S, matDarkWood, { parent: rackGroup, embed: 0.02 * S });
        const blade = makeMesh(`goblin_spear_blade_${si + 1}`, spearBladeGeo, matIron);
        blade.position.set(L.rackX + ox, groundY + 1.12 * S, L.rackZ + 0.02 * S);
        blade.rotation.x = -0.17;
        rackGroup.add(blade);
    }
    spearBladeGeo.dispose();

    // Iron-Banded Loot Barrel beside the Weapon Rack
    const rBarrel = 0.24 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.28 * S], [rBarrel * 0.84, 0.56 * S], [0, 0.56 * S]
    ], 12, null, 38);
    const barrel = markNamedPart(makeMesh('camp_loot_barrel', barrelGeo, matTimber));
    barrel.position.set(L.rackX - 0.18 * S, groundY - 0.01 * S, L.rackZ + 0.56 * S);
    rackGroup.add(barrel);

    const barrelBandGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.99, 0], [rBarrel * 1.02, 0.06 * S], [0, 0.06 * S]
    ], 12, null, 38);
    const barrelBand = makeMesh('camp_barrel_band', barrelBandGeo, matIron);
    barrelBand.position.set(L.rackX - 0.18 * S, groundY + 0.25 * S, L.rackZ + 0.56 * S);
    rackGroup.add(barrelBand);

    // 5. Optional Asymmetric Lookout Watchtower + Skinned Clan Banner (Structure Knob 1)
    let towerGroup = null;
    if (hasWatchTower) {
        towerGroup = makeGroup('watchtower_group');
        animGroup.add(towerGroup);

        const tHalf = L.towerW * 0.44;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`tower_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [L.towerX + sx * tHalf * 1.16, groundY - 0.03 * S, L.towerZ + sz * tHalf * 1.16],
                    [L.towerX + sx * tHalf, L.towerDeckY + 0.82 * S, L.towerZ + sz * tHalf],
                    [0.085 * S, 0.068 * S], matTimber, { parent: towerGroup, embed: 0.03 * S });
            }
        }
        // Cross braces (offset slightly in Z to avoid coplanar overlap)
        makeStrutBetween('tower_xbrace_f1', [L.towerX - tHalf * 1.08, groundY + 0.22 * S, L.towerZ + tHalf * 1.08], [L.towerX + tHalf * 1.02, L.towerDeckY - 0.14 * S, L.towerZ + tHalf * 1.02], 0.042 * S, matDarkWood, { parent: towerGroup, embed: 0.025 * S });
        makeStrutBetween('tower_xbrace_f2', [L.towerX + tHalf * 1.08, groundY + 0.22 * S, L.towerZ + tHalf * 1.13], [L.towerX - tHalf * 1.02, L.towerDeckY - 0.14 * S, L.towerZ + tHalf * 1.07], 0.042 * S, matDarkWood, { parent: towerGroup, embed: 0.025 * S });

        const deck = markNamedPart(makeMesh('watchtower_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.18 * S, 0.16 * S, L.towerW + 0.18 * S, 0.04 * S, 2, 2.4)), matDarkWood));
        deck.position.set(L.towerX, L.towerDeckY, L.towerZ);
        towerGroup.add(deck);

        // Chunky Parapet Boards on all 4 sides
        const paraH = 0.56 * S;
        const paraY = L.towerDeckY + 0.08 * S + paraH * 0.5;
        for (const sz of [-1, 1]) {
            const wallFB = makeMesh(`tower_parapet_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.towerW + 0.04 * S, paraH, 0.11 * S, 0.025 * S, 2, 2.4), matTimber);
            wallFB.position.set(L.towerX, paraY, L.towerZ + sz * (L.towerW * 0.48));
            towerGroup.add(wallFB);
        }
        for (const sx of [-1, 1]) {
            const wallLR = makeMesh(`tower_parapet_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, paraH, L.towerW - 0.10 * S, 0.025 * S, 2, 2.4), matTimber);
            wallLR.position.set(L.towerX + sx * (L.towerW * 0.48), paraY, L.towerZ);
            towerGroup.add(wallLR);
        }

        // Sloped Hide Shade Canopy over Watchtower
        const canopyY = L.towerDeckY + 1.05 * S;
        const towerCanopy = makeMesh('watchtower_canopy', makeRoundedBox(L.towerW + 0.34 * S, 0.10 * S, L.towerW + 0.34 * S, 0.03 * S, 2, 2.4), matHide);
        towerCanopy.position.set(L.towerX, canopyY, L.towerZ);
        towerCanopy.rotation.set(0.18, 0, -0.10);
        towerGroup.add(towerCanopy);

        // Watchtower Signal Brazier on Front-Right Corner
        const brazX = L.towerX + tHalf;
        const brazZ = L.towerZ + tHalf;
        const brazBasket = makeMesh('tower_brazier_basket', makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.19 * S, 0.18 * S], [0.15 * S, 0.18 * S], [0, 0.10 * S]
        ], 10, null, 35), matIron);
        brazBasket.position.set(brazX, L.towerDeckY + 0.78 * S, brazZ);
        towerGroup.add(brazBasket);
        const brazGlow = makeMesh('tower_brazier_ember', makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.15 }), matEmber, false);
        brazGlow.position.set(brazX, L.towerDeckY + 0.94 * S, brazZ);
        towerGroup.add(brazGlow);

        // Tall War Banner Pole + Skinned Tattered Clan Banner (bindAutoSkinByAxis)
        const poleX = L.towerX - tHalf;
        const poleZ = L.towerZ + tHalf;
        const poleTopY = L.towerDeckY + 2.28 * S;
        makeStrutBetween('war_banner_pole', [poleX, L.towerDeckY, poleZ], [poleX, poleTopY, poleZ], [0.052 * S, 0.034 * S], matDarkWood, { parent: towerGroup, embed: 0.03 * S });
        makeStrutBetween('war_banner_crossbar', [poleX - 0.04 * S, poleTopY - 0.18 * S, poleZ], [poleX + 0.68 * S, poleTopY - 0.18 * S, poleZ], 0.028 * S, matIron, { parent: towerGroup, embed: 0.02 * S });

        const flagAnchor = makeGroup('flag_banner_anchor');
        flagAnchor.position.set(poleX + 0.34 * S, poleTopY - 0.19 * S, poleZ + 0.01 * S);
        towerGroup.add(flagAnchor);

        const bannerGeo = makeSubdividedSheet(0.60 * S, 0.92 * S, 0.024 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
            curveZ: 0.07 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        bindAutoSkinByAxis('goblin_war_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagAnchor
        });
    }

    // 6. Optional Curved Spiked Log Palisade & Skull Totem Gateway (Structure Knob 2)
    if (hasSpikePalisade) {
        const palisadeGroup = makeGroup('spike_palisade_group');
        animGroup.add(palisadeGroup);

        const rWall = L.rPlinth * 0.80;
        const rStake = 0.115 * S;
        const stakeGeo = makeLatheProfile([
            [0, 0],
            [rStake * 1.06, 0],
            [rStake * 0.96, 0.95 * S],
            [rStake * 0.62, 1.24 * S],
            [0, 1.42 * S]
        ], 8, null, 38);

        // Arc spanning from +40 deg around the back (-Z) to +320 deg, leaving +Z front gateway open
        const stakeCount = 15;
        const startDeg = 46;
        const endDeg = 314;
        let prevX = null;
        let prevZ = null;
        for (let i = 0; i < stakeCount; i++) {
            const deg = startDeg + (i / (stakeCount - 1)) * (endDeg - startDeg);
            const rad = (deg * Math.PI) / 180;
            const sx = Math.sin(rad) * rWall;
            const sz = Math.cos(rad) * rWall;
            const hScale = 0.88 + rand() * 0.24;
            const stake = makeMesh(`palisade_stake_${i + 1}`, stakeGeo, i % 3 === 0 ? matDarkWood : matTimber);
            stake.position.set(sx, groundY - 0.04 * S, sz);
            stake.scale.set(1, hScale, 1);
            stake.rotation.set((rand() - 0.5) * 0.09, rad, (rand() - 0.5) * 0.09);
            palisadeGroup.add(stake);

            if (prevX !== null) {
                makeStrutBetween(`palisade_rail_${i}`, [prevX, groundY + 0.56 * S, prevZ], [sx, groundY + 0.56 * S, sz], 0.048 * S, matDarkWood, { parent: palisadeGroup, embed: 0.03 * S });
            }
            prevX = sx;
            prevZ = sz;
        }
        stakeGeo.dispose();

        // Twin Front Gateway Totem Posts with Glowing Skull Lanterns
        const skullGeo = makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.0, scaleY: 1.12, scaleZ: 0.95 });
        for (const sgn of [-1, 1]) {
            const gx = sgn * (rWall * 0.66);
            const gz = rWall * 0.72;
            const postTopY = groundY + 1.66 * S;
            makeStrutBetween(`gate_totem_post_${sgn > 0 ? 'l' : 'r'}`, [gx, groundY - 0.04 * S, gz], [gx, postTopY, gz], [0.14 * S, 0.11 * S], matDarkWood, { parent: palisadeGroup, embed: 0.03 * S });

            const band = makeMesh(`gate_iron_band_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.135 * S, 0], [0.135 * S, 0.12 * S], [0, 0.12 * S]], 10, null, 35), matIron);
            band.position.set(gx, postTopY - 0.36 * S, gz);
            palisadeGroup.add(band);

            const skull = makeMesh(`gate_totem_skull_${sgn > 0 ? 'l' : 'r'}`, skullGeo, matBone);
            skull.position.set(gx, postTopY + 0.12 * S, gz);
            skull.rotation.y = sgn * -0.25;
            palisadeGroup.add(skull);

            const lanternGlow = makeMesh(`gate_lantern_glow_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matEmber, false);
            lanternGlow.position.set(gx - sgn * 0.22 * S, postTopY - 0.34 * S, gz + 0.08 * S);
            palisadeGroup.add(lanternGlow);
            makeStrutBetween(`gate_lantern_arm_${sgn > 0 ? 'l' : 'r'}`, [gx, postTopY - 0.24 * S, gz], [gx - sgn * 0.22 * S, postTopY - 0.24 * S, gz + 0.08 * S], 0.025 * S, matIron, { parent: palisadeGroup, embed: 0.02 * S });
        }
        skullGeo.dispose();
    }

    // 7. Ground Scatter Boulders & Moss Tufts (Strictly Clamped Inside Plinth)
    const rockGeo = makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.05 }));
    const mossGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15 });
    const scatterPts = [
        [0.64 * L.rPlinth, 0.42 * L.rPlinth],
        [-0.64 * L.rPlinth, 0.44 * L.rPlinth],
        [0.54 * L.rPlinth, -0.52 * L.rPlinth]
    ];
    for (let i = 0; i < scatterPts.length; i++) {
        const [rx, rz] = scatterPts[i];
        const rock = makeMesh(`camp_boulder_${i + 1}`, rockGeo, matStone);
        rock.position.set(rx, groundY + 0.08 * S, rz);
        rock.rotation.y = i * 1.15;
        const tuft = makeMesh(`camp_moss_tuft_${i + 1}`, mossGeo, matMoss);
        tuft.position.set(rx - 0.16 * S, groundY + 0.07 * S, rz + 0.14 * S);
        animGroup.add(rock, tuft);
    }
    rockGeo.dispose();
    mossGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundY, L.rPlinth * 0.84], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.10 * S, L.tentZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [L.fireX, groundY + 0.24 * S, L.fireZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(plinth, { name: 'col_camp_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tentGroup, { name: 'col_warchief_tent', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(fireGroup, { name: 'col_camp_firepit', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (towerGroup) {
        addAutoCollider(towerGroup, { name: 'col_watchtower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}