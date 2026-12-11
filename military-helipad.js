// Asset: military_helipad | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical elevated concrete & steel helipad complex with corner ATC radar tower, windsock, fuel depot, and night approach lighting.
export const meta = {
    id: 'military_helipad',
    name: 'Military Tactical Helipad',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'landing_zone', 'night_beacon'],
    sceneTags: ['military', 'helipad', 'tactical', 'base', 'landing_pad', 'radar', 'aviation', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_tan', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBlastWalls: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical LZ', values: { colorway: 'olive_tactical', accentColor: '', towerRatio: 1.0, hasBlastWalls: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Field Pad', values: { colorway: 'desert_tan', accentColor: '', towerRatio: 0.85, hasBlastWalls: false, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Fortified Command Pad', values: { colorway: 'olive_tactical', accentColor: '', towerRatio: 1.2, hasBlastWalls: true, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Beacon LZ', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', towerRatio: 1.05, hasBlastWalls: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Desert Outpost', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', towerRatio: 1.1, hasBlastWalls: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['military_comms_radar_tower', 'military_armored_humvee', 'military_fuel_tanker_truck', 'military_sandbag_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_tan', 'arctic_slate'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerRatio = clamp(options.towerRatio, 0.85, 1.2, 1.0);
    const hasBlastWalls = options.hasBlastWalls !== undefined ? Boolean(options.hasBlastWalls) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerRatio, hasBlastWalls, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: {
            concrete: '#8A8F8C', tarmac: '#32383E', armor: '#4F5D46', steel: '#6D767E',
            hazard: '#E5A92A', equipRed: '#C93B4B', sandbag: '#B8A078', glass: '#7BC8E6',
            glow: '#40FF9E', beacon: '#FF4B3E'
        },
        desert_tan: {
            concrete: '#C2B197', tarmac: '#3E3A36', armor: '#9E855F', steel: '#696662',
            hazard: '#F0AE2E', equipRed: '#C8433B', sandbag: '#D4BE92', glass: '#8FD3F4',
            glow: '#FF9E2C', beacon: '#FF5238'
        },
        arctic_slate: {
            concrete: '#B8C2CC', tarmac: '#2C333D', armor: '#5B6B7D', steel: '#8B98A6',
            hazard: '#F2B830', equipRed: '#D4424E', sandbag: '#9BA5B0', glass: '#9CE0FF',
            glow: '#00E5FF', beacon: '#FF3B5C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        skirtW: 15.2 * S, skirtD: 15.2 * S, skirtH: 0.34 * S,
        apronW: 14.2 * S, apronD: 14.2 * S, apronH: 0.52 * S,
        deckW: 10.6 * S, deckD: 10.6 * S, deckH: 0.44 * S,
        deckOffsetX: 0.75 * S, deckOffsetZ: 0.65 * S,
        rampW: 3.4 * S, rampD: 2.3 * S,
        towerW: 3.1 * S, towerD: 3.1 * S,
        bunkerH: 3.4 * S * towerRatio, cabH: 2.45 * S * towerRatio,
        mastH: 3.6 * S * towerRatio,
        towerX: -4.95 * S, towerZ: -4.95 * S,
        windX: 5.55 * S, windZ: -5.55 * S, windPoleH: 4.8 * S,
        rFuel: 0.56 * S, fuelLen: 2.1 * S,
        rBeacon: 0.20 * S,
        hasBlastWalls, hasFloodlights
    });
    const apronTopY = L.skirtH + L.apronH - 0.03 * S;
    const deckTopY = apronTopY + L.deckH - 0.02 * S;
    const sm = roleProfile.smoothness || 2.35;

    const matConcrete = makeMat('mat_hp_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matTarmac = makeMat('mat_hp_tarmac', 'stone_mineral', { color: pal.tarmac, roughness: 0.86, metalness: 0.04 });
    const matArmor = makeMat('mat_hp_armor', 'primary_surface', { color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_hp_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matHazard = makeMat('mat_hp_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.44, metalness: 0.08 });
    const matEquipRed = makeMat('mat_hp_equip_red', 'cloth_accent', { color: pal.equipRed, roughness: 0.42, metalness: 0.10 });
    const matSandbag = makeMat('mat_hp_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_hp_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false });
    const matGlow = makeMat('mat_hp_nav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hp_obs_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.40, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hp_concrete) matByName.mat_hp_concrete.color.set(p.concrete);
        if (matByName.mat_hp_tarmac) matByName.mat_hp_tarmac.color.set(p.tarmac);
        if (matByName.mat_hp_armor) matByName.mat_hp_armor.color.set(p.armor);
        if (matByName.mat_hp_steel) matByName.mat_hp_steel.color.set(p.steel);
        if (matByName.mat_hp_hazard) matByName.mat_hp_hazard.color.set(p.hazard);
        if (matByName.mat_hp_sandbag) matByName.mat_hp_sandbag.color.set(p.sandbag);
        if (matByName.mat_hp_nav_glow) {
            matByName.mat_hp_nav_glow.color.set(g);
            setDayEmissive(matByName.mat_hp_nav_glow, g, 0.35);
            setNightEmissive(matByName.mat_hp_nav_glow, g, 1.75);
        }
        if (matByName.mat_hp_obs_beacon) {
            matByName.mat_hp_obs_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_hp_obs_beacon, p.beacon, 0.40);
            setNightEmissive(matByName.mat_hp_obs_beacon, p.beacon, 1.85);
        }
    });

    // 1. Stepped Foundation Skirt, Concrete Apron & Elevated Landing Deck
    const skirt = markNamedPart(makeMesh('helipad_foundation_skirt', makeRoundedBox(L.skirtW, L.skirtH, L.skirtD, 0.10 * S, 2, sm), matConcrete));
    skirt.position.set(0, L.skirtH * 0.5, 0);
    animGroup.add(skirt);

    const apron = markNamedPart(makeMesh('helipad_concrete_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.10 * S, 2, sm)), matConcrete));
    apron.position.set(0, L.skirtH + L.apronH * 0.5 - 0.03 * S, 0);
    animGroup.add(apron);

    const deck = markNamedPart(makeMesh('helipad_landing_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.08 * S, 2, sm)), matTarmac));
    deck.position.set(L.deckOffsetX, apronTopY + L.deckH * 0.5 - 0.02 * S, L.deckOffsetZ);
    animGroup.add(deck);

    // Hazard curb bumpers framing the elevated landing deck
    const curbXGeo = makeRoundedBox(L.deckW - 0.8 * S, 0.16 * S, 0.26 * S, 0.04 * S, 1, sm);
    const curbZGeo = makeRoundedBox(0.26 * S, 0.16 * S, L.deckD - 0.8 * S, 0.04 * S, 1, sm);
    for (const [tag, x, z, geo] of [
        ['north', L.deckOffsetX, L.deckOffsetZ - L.deckD * 0.5 + 0.22 * S, curbXGeo],
        ['east', L.deckOffsetX + L.deckW * 0.5 - 0.22 * S, L.deckOffsetZ, curbZGeo],
        ['west', L.deckOffsetX - L.deckW * 0.5 + 0.22 * S, L.deckOffsetZ, curbZGeo]
    ]) {
        const curb = makeMesh(`helipad_curb_${tag}`, geo, matHazard);
        curb.position.set(x, deckTopY + 0.06 * S, z);
        animGroup.add(curb);
    }
    const curbSplitGeo = makeRoundedBox(2.9 * S, 0.16 * S, 0.26 * S, 0.04 * S, 1, sm);
    for (const sx of [-1, 1]) {
        const cFront = makeMesh(`helipad_curb_south_${sx > 0 ? 'l' : 'r'}`, curbSplitGeo, matHazard);
        cFront.position.set(L.deckOffsetX + sx * 3.35 * S, deckTopY + 0.06 * S, L.deckOffsetZ + L.deckD * 0.5 - 0.22 * S);
        animGroup.add(cFront);
    }
    curbXGeo.dispose(); curbZGeo.dispose(); curbSplitGeo.dispose();

    // 512px Tactical Helipad "H" Landing Surface Decal
    const matPadDecal = makeCanvasDecal('mat_hp_pad_marking', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = '#E5A92A';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.setLineDash([22, 16]);
        ctx2d.strokeStyle = '#EAE6DA';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.fillStyle = '#F2EFE6';
        const barW = w * 0.085, barH = h * 0.42, spanX = w * 0.145;
        ctx2d.fillRect(cx - spanX - barW * 0.5, cy - barH * 0.5, barW, barH);
        ctx2d.fillRect(cx + spanX - barW * 0.5, cy - barH * 0.5, barW, barH);
        ctx2d.fillRect(cx - spanX, cy - barW * 0.48, spanX * 2, barW * 0.96);

        ctx2d.fillStyle = '#E5A92A';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LZ-01', cx, h * 0.19, w * 0.36);
        ctx2d.fillText('MAX 18T', cx, h * 0.85, w * 0.40);
    }, {
        width: 512, height: 512, roughness: 0.78, metalness: 0.02,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('helipad_h_marking_decal', deck, matPadDecal, [L.deckW * 0.88, L.deckD * 0.88], {
        face: '+y', surfaceOffset: 0.018 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Front Vehicle & Crew Access Ramp (+Z)
    const rampZ = L.apronD * 0.5 + L.rampD * 0.36;
    const rampSlab = markNamedPart(makeMesh('helipad_access_ramp', makeRoundedBox(L.rampW, 0.34 * S, L.rampD, 0.06 * S, 1, sm), matTarmac));
    rampSlab.position.set(L.deckOffsetX, deckTopY * 0.44, rampZ);
    rampSlab.rotation.x = 0.24;
    animGroup.add(rampSlab);

    const cheekGeo = makeRoundedBox(0.32 * S, 0.62 * S, L.rampD * 0.92, 0.05 * S, 1, sm);
    const bolGeo = makeRoundedBox(0.28 * S, 0.82 * S, 0.28 * S, 0.05 * S, 1, sm);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`helipad_ramp_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matConcrete);
        cheek.position.set(L.deckOffsetX + sx * (L.rampW * 0.5 + 0.14 * S), 0.34 * S, rampZ - 0.10 * S);
        animGroup.add(cheek);
        const bol1 = makeMesh(`helipad_entry_bollard_front_${sx > 0 ? 'l' : 'r'}`, bolGeo, matHazard);
        bol1.position.set(L.deckOffsetX + sx * (L.rampW * 0.5 + 0.46 * S), 0.40 * S, rampZ + L.rampD * 0.35);
        animGroup.add(bol1);
        const bol2 = makeMesh(`helipad_entry_bollard_top_${sx > 0 ? 'l' : 'r'}`, bolGeo, matHazard);
        bol2.position.set(L.deckOffsetX + sx * (L.rampW * 0.5 + 0.46 * S), apronTopY + 0.38 * S, L.deckOffsetZ + L.deckD * 0.5 + 0.18 * S);
        animGroup.add(bol2);
    }
    cheekGeo.dispose(); bolGeo.dispose();

    // 3. Asymmetric Corner Tactical ATC & Radar Tower (-X, -Z)
    const bunkerBaseY = apronTopY - 0.03 * S;
    const bunker = markNamedPart(makeMesh('helipad_atc_bunker', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.bunkerH, L.towerD, 0.10 * S, 2, sm, 0.94)), matArmor));
    bunker.position.set(L.towerX, bunkerBaseY + L.bunkerH * 0.5, L.towerZ);
    animGroup.add(bunker);

    const blastDoor = markNamedPart(makeMesh('helipad_atc_blast_door', makeRecessedPanel(1.25 * S, 2.05 * S, 0.36 * S, 0.18 * S, 0.24 * S, 0.04 * S), matSteel));
    blastDoor.position.set(L.towerX, bunkerBaseY + 1.05 * S, L.towerZ + L.towerD * 0.5 + 0.04 * S);
    animGroup.add(blastDoor);

    const bunkerTopY = bunkerBaseY + L.bunkerH;
    const catwalkW = L.towerW + 0.72 * S;
    const catwalk = markNamedPart(makeMesh('helipad_atc_catwalk', makeRoundedBox(catwalkW, 0.26 * S, catwalkW, 0.06 * S, 1, sm), matSteel));
    catwalk.position.set(L.towerX, bunkerTopY + 0.10 * S, L.towerZ);
    animGroup.add(catwalk);

    const railGeo = makeRoundedBox(catwalkW - 0.12 * S, 0.10 * S, 0.10 * S, 0.03 * S, 1, sm);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`helipad_catwalk_rail_z_${sz > 0 ? 'f' : 'b'}`, railGeo, matHazard);
        rail.position.set(L.towerX, bunkerTopY + 0.72 * S, L.towerZ + sz * (catwalkW * 0.46));
        animGroup.add(rail);
    }
    const postGeo = makeRoundedBox(0.10 * S, 0.62 * S, 0.10 * S, 0.02 * S, 1, sm);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`helipad_catwalk_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matSteel);
            p.position.set(L.towerX + sx * (catwalkW * 0.46), bunkerTopY + 0.42 * S, L.towerZ + sz * (catwalkW * 0.46));
            animGroup.add(p);
        }
    }
    railGeo.dispose(); postGeo.dispose();

    const cabBaseY = bunkerTopY + 0.20 * S;
    const cabW = L.towerW * 0.92;
    const towerCab = markNamedPart(makeMesh('helipad_atc_cabin', bakeConvexEdgeHighlight(makeRoundedBox(cabW, L.cabH, cabW, 0.09 * S, 2, sm, 1.08)), matArmor));
    towerCab.position.set(L.towerX, cabBaseY + L.cabH * 0.5, L.towerZ);
    animGroup.add(towerCab);

    const winFrameGeo = makeRecessedPanel(cabW * 0.78, L.cabH * 0.48, 0.22 * S, 0.12 * S, 0.14 * S, 0.03 * S);
    const winGlassGeo = makeRoundedBox(cabW * 0.66, L.cabH * 0.36, 0.06 * S, 0.02 * S, 1, sm);
    for (const [tag, x, z, ry] of [
        ['front', L.towerX, L.towerZ + cabW * 0.5 + 0.05 * S, 0],
        ['left', L.towerX + cabW * 0.5 + 0.05 * S, L.towerZ, Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`helipad_atc_winframe_${tag}`, winFrameGeo, matSteel);
        wf.position.set(x, cabBaseY + L.cabH * 0.58, z);
        wf.rotation.y = ry;
        animGroup.add(wf);
        const wg = makeMesh(`helipad_atc_glass_${tag}`, winGlassGeo, matGlass, false);
        wg.position.set(x + (ry ? 0.02 * S : 0), cabBaseY + L.cabH * 0.58, z + (ry ? 0 : 0.02 * S));
        wg.rotation.y = ry;
        animGroup.add(wg);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose();

    const cabTopY = cabBaseY + L.cabH;
    const cabRoof = markNamedPart(makeMesh('helipad_atc_roof', makeRoundedBox(cabW + 0.44 * S, 0.32 * S, cabW + 0.44 * S, 0.07 * S, 1, sm), matSteel));
    cabRoof.position.set(L.towerX, cabTopY + 0.12 * S, L.towerZ);
    animGroup.add(cabRoof);

    // 512px Tactical Callsign Plaque on Bunker Front
    const matTowerSign = makeCanvasDecal('mat_hp_tower_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A30';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A92A';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2EFE6';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ATC // LZ-ALPHA', w * 0.5, h * 0.54, w * 0.82);
        ctx2d.fillStyle = '#E5A92A';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('TACTICAL FLIGHT OPS', w * 0.5, h * 0.80, w * 0.80);
    }, { width: 512, height: 192, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('helipad_atc_callsign_plaque', bunker, matTowerSign, [2.1 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.92 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Radar Pedestal, Surveillance Scanner Bar, Comms Whip Antennas & Aviation Beacon
    const roofTopY = cabTopY + 0.26 * S;
    const radarPed = markNamedPart(makeMesh('helipad_radar_pedestal', makeRoundedBox(0.76 * S, 1.05 * S, 0.76 * S, 0.08 * S, 1, sm, 0.78), matSteel));
    radarPed.position.set(L.towerX, roofTopY + 0.48 * S, L.towerZ);
    animGroup.add(radarPed);

    const radarBar = markNamedPart(makeMesh('helipad_radar_scanner', makeRoundedBox(2.55 * S, 0.34 * S, 0.46 * S, 0.06 * S, 1, sm), matArmor));
    radarBar.position.set(L.towerX, roofTopY + 1.12 * S, L.towerZ);
    radarBar.rotation.y = 0.42;
    animGroup.add(radarBar);

    const radarTipGeo = makeRoundedBox(0.24 * S, 0.42 * S, 0.52 * S, 0.04 * S, 1, sm);
    for (const sx of [-1, 1]) {
        const tip = makeMesh(`helipad_radar_endcap_${sx > 0 ? 'l' : 'r'}`, radarTipGeo, matHazard);
        const ox = Math.cos(0.42) * sx * 1.24 * S;
        const oz = -Math.sin(0.42) * sx * 1.24 * S;
        tip.position.set(L.towerX + ox, roofTopY + 1.12 * S, L.towerZ + oz);
        tip.rotation.y = 0.42;
        animGroup.add(tip);
    }
    radarTipGeo.dispose();

    const mast = markNamedPart(makeMesh('helipad_comms_mast', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, L.mastH * 0.35], [0.08 * S, L.mastH], [0, L.mastH]
    ], 10), matSteel));
    mast.position.set(L.towerX - 0.85 * S, roofTopY - 0.04 * S, L.towerZ - 0.85 * S);
    animGroup.add(mast);

    const whip = makeMesh('helipad_comms_whip', makeLatheProfile([
        [0, 0], [0.07 * S, 0], [0.04 * S, L.mastH * 0.72], [0, L.mastH * 0.72]
    ], 8), matSteel);
    whip.position.set(L.towerX + 0.85 * S, roofTopY - 0.04 * S, L.towerZ - 0.85 * S);
    animGroup.add(whip);

    const mastTopY = roofTopY + L.mastH;
    const obsBeacon = markNamedPart(makeMesh('helipad_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false));
    obsBeacon.position.set(L.towerX - 0.85 * S, mastTopY + L.rBeacon * 0.65, L.towerZ - 0.85 * S);
    animGroup.add(obsBeacon);

    // 4. Illuminated Windsock Mast (+X, -Z)
    const windBase = makeMesh('helipad_windsock_base', makeRoundedBox(0.74 * S, 0.42 * S, 0.74 * S, 0.06 * S, 1, sm), matSteel);
    windBase.position.set(L.windX, apronTopY + 0.18 * S, L.windZ);
    animGroup.add(windBase);

    const windPole = markNamedPart(makeMesh('helipad_windsock_pole', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.09 * S, L.windPoleH * 0.5], [0.065 * S, L.windPoleH], [0, L.windPoleH]
    ], 10), matSteel));
    windPole.position.set(L.windX, apronTopY + 0.32 * S, L.windZ);
    animGroup.add(windPole);

    const windTopY = apronTopY + 0.32 * S + L.windPoleH;
    const windArm = makeMesh('helipad_windsock_arm', makeRoundedBox(0.55 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, sm), matSteel);
    windArm.position.set(L.windX - 0.24 * S, windTopY - 0.22 * S, L.windZ);
    animGroup.add(windArm);

    const windSock = markNamedPart(makeMesh('helipad_windsock_cone', makeTaperedTube([
        [L.windX - 0.46 * S, windTopY - 0.22 * S, L.windZ],
        [L.windX - 1.15 * S, windTopY - 0.30 * S, L.windZ + 0.18 * S],
        [L.windX - 1.85 * S, windTopY - 0.48 * S, L.windZ + 0.34 * S]
    ], [0.24 * S, 0.18 * S, 0.10 * S], 12, 10), matEquipRed));
    animGroup.add(windSock);

    const windLight = makeMesh('helipad_windsock_beacon', new THREE.SphereGeometry(0.14 * S, 8, 6), matBeacon, false);
    windLight.position.set(L.windX, windTopY + 0.10 * S, L.windZ);
    animGroup.add(windLight);

    // 5. Perimeter Flush Approach Landing Lights (8 units around deck)
    const lgtHouseGeo = makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.04 * S, 1, sm);
    const lgtLensGeo = new THREE.SphereGeometry(0.11 * S, 8, 6);
    const dx = L.deckW * 0.5 + 0.26 * S;
    const dz = L.deckD * 0.5 + 0.26 * S;
    const edgeCoords = [
        [-dx, -dz * 0.55], [-dx, dz * 0.55], [dx, -dz * 0.55], [dx, dz * 0.55],
        [-dx * 0.55, -dz], [dx * 0.55, -dz], [-dx * 0.55, dz], [dx * 0.55, dz]
    ];
    for (let i = 0; i < edgeCoords.length; i++) {
        const [ex, ez] = edgeCoords[i];
        const hMesh = makeMesh(`helipad_edge_light_base_${i + 1}`, lgtHouseGeo, matSteel);
        hMesh.position.set(L.deckOffsetX + ex, apronTopY + 0.05 * S, L.deckOffsetZ + ez);
        animGroup.add(hMesh);
        const lMesh = makeMesh(`helipad_edge_light_lens_${i + 1}`, lgtLensGeo, matGlow, false);
        lMesh.position.set(L.deckOffsetX + ex, apronTopY + 0.13 * S, L.deckOffsetZ + ez);
        animGroup.add(lMesh);
    }
    lgtHouseGeo.dispose(); lgtLensGeo.dispose();

    // 6. Tactical JP-8 Fuel & Fire-Suppression Depot (-X, +Z front-right apron)
    const fuelGroupX = -5.65 * S, fuelGroupZ = 2.65 * S;
    const fuelTankGeo = makeLatheProfile([
        [0, -L.fuelLen * 0.5], [L.rFuel * 0.85, -L.fuelLen * 0.46], [L.rFuel, -L.fuelLen * 0.38],
        [L.rFuel, L.fuelLen * 0.38], [L.rFuel * 0.85, L.fuelLen * 0.46], [0, L.fuelLen * 0.5]
    ], 14);
    const fuelTank = markNamedPart(makeMesh('helipad_fuel_tank', fuelTankGeo, matArmor));
    fuelTank.rotation.x = Math.PI * 0.5;
    fuelTank.position.set(fuelGroupX, apronTopY + L.rFuel + 0.26 * S, fuelGroupZ);
    animGroup.add(fuelTank);

    const cradleGeo = makeRoundedBox(L.rFuel * 1.65, 0.38 * S, 0.28 * S, 0.04 * S, 1, sm);
    for (const sz of [-0.62 * S, 0.62 * S]) {
        const cradle = makeMesh(`helipad_fuel_cradle_${sz > 0 ? 'f' : 'b'}`, cradleGeo, matSteel);
        cradle.position.set(fuelGroupX, apronTopY + 0.17 * S, fuelGroupZ + sz);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const fuelCap = makeMesh('helipad_fuel_valve_collar', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 1, sm), matHazard);
    fuelCap.position.set(fuelGroupX, apronTopY + L.rFuel * 2 + 0.30 * S, fuelGroupZ);
    animGroup.add(fuelCap);

    const fireBox = markNamedPart(makeMesh('helipad_fire_suppression_cabinet', makeRoundedBox(0.95 * S, 1.35 * S, 0.68 * S, 0.06 * S, 1, sm), matEquipRed));
    fireBox.position.set(fuelGroupX, apronTopY + 0.66 * S, fuelGroupZ + 1.85 * S);
    animGroup.add(fireBox);

    const hoseReel = makeMesh('helipad_foam_reel', makeLatheProfile([
        [0, -0.14 * S], [0.28 * S, -0.14 * S], [0.28 * S, 0.14 * S], [0, 0.14 * S]
    ], 12), matHazard);
    hoseReel.rotation.z = Math.PI * 0.5;
    hoseReel.position.set(fuelGroupX + 0.50 * S, apronTopY + 0.88 * S, fuelGroupZ + 1.85 * S);
    animGroup.add(hoseReel);

    // 7. Tactical Supply Crates & Sandbag Cluster (-X, +Z corner)
    const crate1 = makeMesh('helipad_ammo_crate_1', makeRoundedBox(1.15 * S, 0.68 * S, 0.78 * S, 0.05 * S, 1, sm), matArmor);
    placeOnPlinth(crate1, apron, { xRatio: -0.82, zRatio: 0.84, margin: 0.30 * S, embed: 0.02 * S });
    animGroup.add(crate1);

    const crate2 = makeMesh('helipad_ammo_crate_2', makeRoundedBox(0.82 * S, 0.54 * S, 0.62 * S, 0.05 * S, 1, sm), matHazard);
    crate2.position.set(crate1.position.x + 0.08 * S, crate1.position.y + 0.60 * S, crate1.position.z - 0.04 * S);
    crate2.rotation.y = 0.16;
    animGroup.add(crate2);

    const bagGeo = makeRoundedBox(0.92 * S, 0.34 * S, 0.44 * S, 0.12 * S, 1, 2.4);
    for (let bi = 0; bi < 3; bi++) {
        const bag = makeMesh(`helipad_sandbag_tier_${bi + 1}`, bagGeo, matSandbag);
        bag.position.set(-5.65 * S + (bi === 2 ? 0.12 * S : 0), apronTopY + 0.16 * S + bi * 0.28 * S, -1.55 * S + (bi === 1 ? 0.18 * S : 0));
        bag.rotation.y = (bi - 1) * 0.08;
        animGroup.add(bag);
    }
    bagGeo.dispose();

    // 8. Optional Reinforced Concrete Blast Deflector Walls (hasBlastWalls)
    if (L.hasBlastWalls) {
        const bwGeo = makeRoundedBox(2.55 * S, 1.55 * S, 0.38 * S, 0.06 * S, 1, sm, 0.84);
        const wallSpecs = [
            ['north_1', -0.95 * S, -6.35 * S, 0, -0.22],
            ['north_2', 1.85 * S, -6.35 * S, 0, -0.22],
            ['north_3', 4.45 * S, -6.35 * S, 0, -0.22],
            ['east_1', 6.45 * S, -2.55 * S, -Math.PI * 0.5, -0.22],
            ['east_2', 6.45 * S, 0.35 * S, -Math.PI * 0.5, -0.22],
            ['east_3', 6.45 * S, 3.25 * S, -Math.PI * 0.5, -0.22]
        ];
        for (const [tag, wx, wz, ry, tilt] of wallSpecs) {
            const wall = makeMesh(`helipad_blast_wall_${tag}`, bwGeo, matConcrete);
            wall.position.set(wx, apronTopY + 0.72 * S, wz);
            wall.rotation.order = 'YXZ';
            wall.rotation.set(tilt, ry, 0);
            animGroup.add(wall);

            const backDx = ry === 0 ? 0 : 0.42 * S;
            const backDz = ry === 0 ? -0.42 * S : 0;
            makeStrutBetween(
                `helipad_blast_strut_${tag}`,
                [wx + backDx, apronTopY - 0.02 * S, wz + backDz],
                [wx + backDx * 0.2, apronTopY + 1.15 * S, wz + backDz * 0.2],
                [0.09 * S, 0.07 * S],
                matSteel,
                { embed: 0.03 * S, parent: animGroup }
            );
        }
        bwGeo.dispose();
    }

    // 9. Optional Corner Floodlight Stanchions (hasFloodlights)
    if (L.hasFloodlights) {
        const stGeo = makeRoundedBox(0.24 * S, 2.65 * S, 0.24 * S, 0.04 * S, 1, sm);
        const headGeo = makeRoundedBox(0.68 * S, 0.34 * S, 0.30 * S, 0.05 * S, 1, sm);
        const fLensGeo = makeRoundedBox(0.54 * S, 0.22 * S, 0.08 * S, 0.02 * S, 1, sm);
        const corners = [
            ['fl', 0.88, 0.88, -Math.PI * 0.75],
            ['fr', -0.52, 0.88, Math.PI * 0.75],
            ['bl', 0.88, -0.56, -Math.PI * 0.25],
            ['br', -0.88, -0.18, Math.PI * 0.5]
        ];
        for (const [tag, xr, zr, aimY] of corners) {
            const post = makeMesh(`helipad_flood_post_${tag}`, stGeo, matSteel);
            placeOnPlinth(post, apron, { xRatio: xr, zRatio: zr, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(post);

            const hy = post.position.y + 1.32 * S;
            const head = makeMesh(`helipad_flood_head_${tag}`, headGeo, matArmor);
            head.position.set(post.position.x, hy, post.position.z);
            head.rotation.order = 'YXZ';
            head.rotation.set(0.32, aimY, 0);
            animGroup.add(head);

            const lens = makeMesh(`helipad_flood_lens_${tag}`, fLensGeo, matGlow, false);
            lens.position.set(
                post.position.x + Math.sin(aimY) * 0.16 * S,
                hy - 0.04 * S,
                post.position.z + Math.cos(aimY) * 0.16 * S
            );
            lens.rotation.order = 'YXZ';
            lens.rotation.set(0.32, aimY, 0);
            animGroup.add(lens);
        }
        stGeo.dispose(); headGeo.dispose(); fLensGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.deckOffsetX, 0, rampZ + L.rampD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.towerX, roofTopY + 1.45 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('top_stack', animGroup, [L.deckOffsetX, deckTopY + 0.02 * S, L.deckOffsetZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([skirt, apron, deck], { name: 'col_helipad_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([bunker, towerCab, cabRoof], { name: 'col_helipad_atc_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_helipad_ramp', type: 'box', parentNode: animGroup,
        center: [L.deckOffsetX, deckTopY * 0.44, rampZ],
        rot: [0.24, 0, 0],
        halfExtents: [L.rampW * 0.5, 0.22 * S, L.rampD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}