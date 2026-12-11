// Asset: rts_defense_wall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified modular RTS defense wall bastion with battered glacis armor, rear catwalk, turret pad & toggleable energy barrier.

export const meta = {
    id: 'rts_defense_wall',
    name: 'RTS Defense Wall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fortification_wall', 'modular_snap', 'turret_hardpoint', 'night_beacon'],
    sceneTags: ['rts', 'defense', 'wall', 'fortification', 'bunker', 'sci-fi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_dominion', 'desert_garrison'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasEnergyShieldAndSensor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Bastion', values: { colorway: 'vanguard_blue', accentColor: '', wallWidth: 4.4, wallHeight: 3.2, hasEnergyShieldAndSensor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Outpost Wall', values: { colorway: 'desert_garrison', accentColor: '', wallWidth: 3.6, wallHeight: 2.6, hasEnergyShieldAndSensor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dominion Citadel Wall', values: { colorway: 'crimson_dominion', accentColor: '', wallWidth: 5.2, wallHeight: 3.8, hasEnergyShieldAndSensor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shield Alert', values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', wallWidth: 4.4, wallHeight: 3.5, hasEnergyShieldAndSensor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Unshielded Rampart', values: { colorway: 'desert_garrison', accentColor: '#FF9E2C', wallWidth: 4.8, wallHeight: 2.9, hasEnergyShieldAndSensor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_plasma_turret', 'rts_command_bunker', 'rts_blast_gate', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_dominion', 'desert_garrison'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallWidth = clamp(options.wallWidth, 3.6, 5.2, 4.4);
    const wallHeight = clamp(options.wallHeight, 2.6, 3.8, 3.2);
    const hasEnergyShieldAndSensor = options.hasEnergyShieldAndSensor !== undefined ? Boolean(options.hasEnergyShieldAndSensor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wallWidth, wallHeight, hasEnergyShieldAndSensor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { armor: '#3B669C', concrete: '#7A838F', trim: '#47505C', steel: '#9AA7B5', darkMetal: '#343B44', crate: '#5D6E52', glow: '#00E5FF', shield: '#4CE8FF' },
        crimson_dominion: { armor: '#963A42', concrete: '#6A6E75', trim: '#3E424A', steel: '#A8B2BD', darkMetal: '#2D3138', crate: '#665242', glow: '#FF3B6B', shield: '#FF6B8A' },
        desert_garrison: { armor: '#B8955E', concrete: '#8E8475', trim: '#5B544A', steel: '#A4A9AD', darkMetal: '#3B3936', crate: '#736243', glow: '#FF9E2C', shield: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);
    const shieldHex = resolveHex(accentColor, pal.shield);

    const wallTaper = 0.90;
    const L = strictLayout({
        S,
        plinthW: (wallWidth + 0.64) * S,
        plinthH: 0.24 * S,
        plinthD: 2.65 * S,
        wallW: wallWidth * S,
        wallH: wallHeight * S,
        wallD: 1.38 * S,
        wallTaper,
        bastionW: 0.78 * S,
        bastionD: 1.66 * S,
        bastionH: (wallHeight + 0.24) * S,
        parapetH: 0.22 * S,
        merlonH: 0.52 * S,
        catwalkY: (wallHeight * 0.56) * S,
        catwalkD: 0.76 * S,
        rTurretPad: 0.48 * S,
        rPowerDrum: 0.24 * S,
        hasEnergyShieldAndSensor
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matConcrete = makeMat('mat_rts_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_rts_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.52, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_rts_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.10, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_rts_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_rts_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matCrate = makeMat('mat_rts_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.74, metalness: 0.04, microKind: 'panel_lines'
    });
    const matEmissive = makeMat('mat_rts_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBarrier = makeMat('mat_rts_barrier', 'glass_clear', {
        color: shieldHex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: nightMode ? 0.42 : 0.28,
        depthWrite: false, side: THREE.FrontSide,
        emissive: shieldHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: shieldHex, dayEmissiveIntensity: 0.28,
        nightEmissive: shieldHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        const sh = rHex(applied.accentColor, p.shield);
        if (matByName.mat_rts_concrete) matByName.mat_rts_concrete.color.set(p.concrete);
        if (matByName.mat_rts_armor) matByName.mat_rts_armor.color.set(p.armor);
        if (matByName.mat_rts_trim) matByName.mat_rts_trim.color.set(p.trim);
        if (matByName.mat_rts_crate) matByName.mat_rts_crate.color.set(p.crate);
        if (matByName.mat_rts_emissive) {
            matByName.mat_rts_emissive.color.set(g);
            setDayEmissive(matByName.mat_rts_emissive, g, 0.42);
            setNightEmissive(matByName.mat_rts_emissive, g, 1.65);
        }
        if (matByName.mat_rts_barrier) {
            matByName.mat_rts_barrier.color.set(sh);
            setDayEmissive(matByName.mat_rts_barrier, sh, 0.28);
            setNightEmissive(matByName.mat_rts_barrier, sh, 0.95);
        }
    });

    // 1. Grounded Foundation Plinth & Stepped Curbs
    const plinth = markNamedPart(makeMesh('wall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, smooth), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const innerSpanW = L.wallW - L.bastionW * 1.45;

    // 2. Primary Tapered Bulkhead Core
    const wallCore = markNamedPart(makeMesh('wall_bulkhead_core', makeRoundedBox(innerSpanW + 0.16 * S, L.wallH, L.wallD, 0.05 * S, 2, smooth, L.wallTaper), matConcrete));
    wallCore.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallCore);

    const wallMidBelt = makeMesh('wall_armor_belt', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.06 * S, 0.44 * S, L.wallD * 0.98 + 0.09 * S, 0.03 * S, 2, 2.5)), matArmor);
    wallMidBelt.position.set(0, wallBaseY + L.wallH * 0.58, 0);
    animGroup.add(wallMidBelt);

    // 3. Front Sloped Glacis Apron
    const glacisPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.36 * S, 0.16 * S],
        [0.06 * S, 0.92 * S],
        [0, 0.92 * S]
    ];
    const glacisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(glacisPts, innerSpanW - 0.12 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const frontGlacis = markNamedPart(makeMesh('wall_front_glacis', glacisGeo, matTrim));
    frontGlacis.position.set(0, wallBaseY + 0.01 * S, L.wallD * 0.47);
    animGroup.add(frontGlacis);
    glacisGeo.dispose();

    // 4. Front Recessed Armored Blast Bay + 512px Faction/Hazard Stencil Decal
    const bayH = 1.06 * S;
    const bayW = Math.min(1.56 * S, innerSpanW * 0.56);
    const bayD = 0.24 * S;
    const bayRecess = 0.12 * S;
    const bayCenterY = wallBaseY + L.wallH * 0.56;
    const bayBotY = bayCenterY - bayH * 0.5;
    const zWallAtBay = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * Math.max(0, (bayBotY - wallBaseY) / L.wallH));
    const bayCenterZ = zWallAtBay + bayRecess - bayD * 0.5 + 0.055 * S;

    const frontBay = markNamedPart(makeMesh('wall_front_blast_bay', makeRecessedPanel(bayW, bayH, bayD, 0.11 * S, bayRecess, 0.018 * S), matArmor));
    frontBay.position.set(0, bayCenterY, bayCenterZ);
    animGroup.add(frontBay);

    const factionDecalMat = makeCanvasDecal('mat_rts_faction_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.fillStyle = '#F2C94C';
        const stripeH = h * 0.14;
        ctx2d.fillRect(0, h - stripeH, w, stripeH);
        ctx2d.fillStyle = '#232830';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h - stripeH);
            ctx2d.lineTo(i * 64 + 30, h - stripeH);
            ctx2d.lineTo(i * 64 + 10, h);
            ctx2d.lineTo(i * 64 - 20, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.56, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('wall_faction_stencil', frontBay, factionDecalMat, [bayW - 0.24 * S, bayH - 0.24 * S], {
        face: '+z', insideRecess: true, recessDepth: bayRecess, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Twin Firing Embrasures & Rivet Studs
    const embW = 0.44 * S, embH = 0.26 * S;
    const embX = Math.min(innerSpanW * 0.36, bayW * 0.5 + 0.34 * S);
    const embY = wallBaseY + L.wallH * 0.74;
    const zWallAtEmb = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((embY - wallBaseY) / L.wallH));
    const embGeo = makeRecessedPanel(embW, embH, 0.14 * S, 0.055 * S, 0.07 * S, 0.012 * S);
    const ledGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const emb = makeMesh(`wall_embrasure_${tag}`, embGeo, matDarkMetal);
        emb.position.set(sgn * embX, embY, zWallAtEmb + 0.03 * S);
        const led = makeMesh(`wall_status_led_${tag}`, ledGeo, matEmissive, false);
        led.position.set(sgn * embX, embY - 0.20 * S, zWallAtEmb + 0.05 * S);
        animGroup.add(emb, led);
    }
    embGeo.dispose();
    ledGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.03 * S, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const rx = -innerSpanW * 0.38 + (i / 3) * innerSpanW * 0.76;
        const rv = makeMesh(`front_armor_rivet_${i + 1}`, rivetGeo, matSteel);
        rv.position.set(rx, wallBaseY + L.wallH * 0.88, zWallAtEmb + 0.025 * S);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 5. Flanking Armored Bastion Pillars (Left & Right)
    const bastionX = L.wallW * 0.5 - L.bastionW * 0.5;
    const bastionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.06 * S, 2, smooth, 0.92));
    const collarGeo = makeRoundedBox(L.bastionW + 0.12 * S, 0.42 * S, L.bastionD + 0.12 * S, 0.045 * S, 2, 2.5);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW + 0.08 * S, 0.20 * S, L.bastionD + 0.08 * S, 0.04 * S, 2, 2.5));
    const cheekGeo = makeRoundedBox(0.16 * S, L.bastionH * 0.58, L.bastionD * 0.62, 0.03 * S, 2, 2.5);
    const lampGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.06 * S, 0.015 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * bastionX;
        const pillar = markNamedPart(makeMesh(`bastion_pillar_${tag}`, bastionGeo, matArmor));
        pillar.position.set(bx, wallBaseY + L.bastionH * 0.5, 0);
        const collar = makeMesh(`bastion_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(bx, wallBaseY + 0.21 * S, 0);
        const cap = markNamedPart(makeMesh(`bastion_cap_${tag}`, capGeo, matTrim));
        cap.position.set(bx, wallBaseY + L.bastionH + 0.08 * S, 0);
        const cheek = makeMesh(`bastion_side_plate_${tag}`, cheekGeo, matSteel);
        cheek.position.set(bx + sgn * (L.bastionW * 0.47), wallBaseY + L.bastionH * 0.52, 0);
        const lamp = makeMesh(`bastion_beacon_strip_${tag}`, lampGeo, matEmissive, false);
        lamp.position.set(bx, wallBaseY + L.bastionH - 0.34 * S, L.bastionD * 0.48 + 0.02 * S);
        animGroup.add(pillar, collar, cap, cheek, lamp);
    }
    bastionGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    cheekGeo.dispose();
    lampGeo.dispose();

    // 6. Top Parapet Deck, Crenellations & Circular Turret Mount Pad
    const parapetY = wallBaseY + L.wallH;
    const parapetDeck = markNamedPart(makeMesh('wall_parapet_deck', makeRoundedBox(innerSpanW + 0.24 * S, L.parapetH, L.wallD * 0.96 + 0.16 * S, 0.035 * S, 2, 2.5), matTrim));
    parapetDeck.position.set(0, parapetY + L.parapetH * 0.5 - 0.03 * S, 0);
    animGroup.add(parapetDeck);

    const merlonW = Math.min(0.74 * S, innerSpanW * 0.24);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH, 0.34 * S, 0.035 * S, 2, 2.45, 0.88));
    const merlonShieldGeo = makeRoundedBox(merlonW * 0.78, L.merlonH * 0.62, 0.08 * S, 0.02 * S, 1, 2.5);
    const merlonTopY = parapetY + L.parapetH - 0.04 * S;
    for (let m = -1; m <= 1; m++) {
        const mx = m * (innerSpanW * 0.32);
        const merlon = makeMesh(`parapet_merlon_${m + 2}`, merlonGeo, matArmor);
        merlon.position.set(mx, merlonTopY + L.merlonH * 0.5, L.wallD * 0.34);
        const mShield = makeMesh(`parapet_merlon_shield_${m + 2}`, merlonShieldGeo, matSteel);
        mShield.position.set(mx, merlonTopY + L.merlonH * 0.54, L.wallD * 0.34 + 0.17 * S);
        mShield.rotation.x = -0.14;
        animGroup.add(merlon, mShield);
    }
    merlonGeo.dispose();
    merlonShieldGeo.dispose();

    const padProfile = [
        [0, 0],
        [L.rTurretPad, 0],
        [L.rTurretPad * 0.96, 0.07 * S],
        [L.rTurretPad * 0.84, 0.11 * S],
        [0, 0.11 * S]
    ];
    const turretPad = markNamedPart(makeMesh('top_turret_pad', makeLatheProfile(padProfile, 16, null, 35), matDarkMetal));
    turretPad.position.set(0, merlonTopY - 0.01 * S, -0.14 * S);
    animGroup.add(turretPad);

    const padDecalMat = makeCanvasDecal('mat_rts_pad_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2C94C';
        ctx2d.lineWidth = 24;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MNT', w * 0.5, h * 0.54, w * 0.42);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.20 });
    mountSurfaceDecal('top_turret_pad_decal', turretPad, padDecalMat, [L.rTurretPad * 1.54, L.rTurretPad * 1.54], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Back-3/4 Tactical Catwalk, Gussets, Railings, Ladder & Power Hatch
    const catwalkZ = -L.wallD * 0.46 - L.catwalkD * 0.45;
    const catwalkW = innerSpanW - 0.14 * S;
    const rearCatwalk = markNamedPart(makeMesh('rear_defender_catwalk', makeRoundedBox(catwalkW, 0.12 * S, L.catwalkD, 0.025 * S, 2, 2.6), matDarkMetal));
    rearCatwalk.position.set(0, wallBaseY + L.catwalkY, catwalkZ);
    animGroup.add(rearCatwalk);

    for (let s = -1; s <= 1; s++) {
        const sx = s * (catwalkW * 0.36);
        makeStrutBetween(`catwalk_gusset_${s + 2}`, [sx, wallBaseY + L.catwalkY - 0.52 * S, -L.wallD * 0.46], [sx, wallBaseY + L.catwalkY - 0.04 * S, catwalkZ - L.catwalkD * 0.36], 0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }

    const railPostGeo = makeRoundedBox(0.06 * S, 0.62 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    const railZ = catwalkZ - L.catwalkD * 0.44;
    for (let p = 0; p < 3; p++) {
        const px = -catwalkW * 0.44 + (p / 2) * catwalkW * 0.88;
        const post = makeMesh(`rear_rail_post_${p + 1}`, railPostGeo, matSteel);
        post.position.set(px, wallBaseY + L.catwalkY + 0.34 * S, railZ);
        animGroup.add(post);
    }
    railPostGeo.dispose();

    const rearTopRail = makeMesh('rear_rail_bar', makeRoundedBox(catwalkW * 0.92, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.6), matSteel);
    rearTopRail.position.set(0, wallBaseY + L.catwalkY + 0.62 * S, railZ);
    animGroup.add(rearTopRail);

    // Asymmetric Rear Access Ladder (Right Side, -X)
    const ladderX = -catwalkW * 0.28;
    const ladderZ = catwalkZ - L.catwalkD * 0.48 - 0.05 * S;
    const ladderTopY = wallBaseY + L.catwalkY + 0.04 * S;
    for (const dx of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, wallBaseY, ladderZ - 0.14 * S], [ladderX + dx, ladderTopY, ladderZ], 0.028 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
    }
    for (let r = 1; r <= 4; r++) {
        const frac = r / 5;
        const ry = wallBaseY + frac * (ladderTopY - wallBaseY);
        const rz = (ladderZ - 0.14 * S) * (1 - frac) + ladderZ * frac;
        makeStrutBetween(`rear_ladder_rung_${r}`, [ladderX - 0.18 * S, ry, rz], [ladderX + 0.18 * S, ry, rz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // Rear Power Maintenance Hatch & Glowing Status Strip
    const rearHatch = makeMesh('rear_power_hatch', makeRecessedPanel(0.76 * S, 0.68 * S, 0.14 * S, 0.07 * S, 0.06 * S, 0.012 * S, { face: '-z' }), matTrim);
    rearHatch.position.set(0, wallBaseY + 0.64 * S, -L.wallD * 0.48 - 0.02 * S);
    const rearStatus = makeMesh('rear_power_status', makeRoundedBox(0.38 * S, 0.06 * S, 0.04 * S, 0.01 * S, 1, 2.5), matEmissive, false);
    rearStatus.position.set(0, wallBaseY + 0.84 * S, -L.wallD * 0.48 - 0.06 * S);
    animGroup.add(rearHatch, rearStatus);

    // 8. Hero Asymmetry: Left-Rear Supply Crate, Capacitor Drum & Power Conduit (Clamped Inside Plinth)
    const crateX = Math.min(catwalkW * 0.30, L.plinthW * 0.5 - 0.55 * S);
    const crateZ = -L.wallD * 0.5 - 0.44 * S;
    const supplyCrate = markNamedPart(makeMesh('rear_supply_crate', makeRoundedBox(0.58 * S, 0.42 * S, 0.42 * S, 0.03 * S, 2, 2.5), matCrate));
    supplyCrate.position.set(crateX, wallBaseY + 0.21 * S, crateZ);
    supplyCrate.rotation.y = 0.12;
    const crateLid = makeMesh('rear_supply_crate_lid', makeRoundedBox(0.62 * S, 0.09 * S, 0.46 * S, 0.025 * S, 1, 2.5), matTrim);
    crateLid.position.set(crateX, wallBaseY + 0.44 * S, crateZ);
    crateLid.rotation.y = 0.12;
    animGroup.add(supplyCrate, crateLid);

    const drumX = crateX - 0.62 * S;
    const drumZ = -L.wallD * 0.5 - 0.36 * S;
    const drumPts = [
        [0, 0],
        [L.rPowerDrum, 0],
        [L.rPowerDrum, 0.56 * S],
        [L.rPowerDrum * 0.84, 0.64 * S],
        [0, 0.64 * S]
    ];
    const powerDrum = markNamedPart(makeMesh('rear_capacitor_drum', makeLatheProfile(drumPts, 12, null, 35), matDarkMetal));
    powerDrum.position.set(drumX, wallBaseY, drumZ);
    const drumRing = makeMesh('rear_capacitor_glow', makeRoundedBox(L.rPowerDrum * 1.6, 0.08 * S, L.rPowerDrum * 1.6, 0.02 * S, 1, 2.4), matEmissive, false);
    drumRing.position.set(drumX, wallBaseY + 0.42 * S, drumZ);
    animGroup.add(powerDrum, drumRing);

    const conduitPts = [
        [drumX, wallBaseY + 0.58 * S, drumZ],
        [drumX, wallBaseY + 0.82 * S, drumZ + 0.14 * S],
        [drumX * 0.5, wallBaseY + 0.72 * S, -L.wallD * 0.46]
    ];
    const powerConduit = makeMesh('rear_power_conduit', makeTaperedTube(conduitPts, 0.036 * S, 10, 8), matSteel);
    animGroup.add(powerConduit);

    // 9. Optional Structure Knob: Energy Barrier Emitter Pylons, Hard-Light Shield & Asymmetric Sensor Mast
    const capTopY = wallBaseY + L.bastionH + 0.17 * S;
    if (hasEnergyShieldAndSensor) {
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.78 * S, 0.32 * S, 0.035 * S, 2, 2.5, 0.76));
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (bastionX - 0.12 * S);
            const pylon = markNamedPart(makeMesh(`shield_emitter_pylon_${tag}`, pylonGeo, matDarkMetal));
            pylon.position.set(px, capTopY + 0.36 * S, 0.22 * S);
            pylon.rotation.z = sgn * 0.12;
            const eCore = makeMesh(`shield_emitter_core_${tag}`, coreGeo, matEmissive, false);
            eCore.position.set(px - sgn * 0.06 * S, capTopY + 0.68 * S, 0.22 * S);
            animGroup.add(pylon, eCore);
        }
        pylonGeo.dispose();
        coreGeo.dispose();

        const barrierW = Math.max(1.2 * S, (bastionX - 0.18 * S) * 2);
        const barrierH = 0.66 * S;
        const barrierMesh = markNamedPart(makeMesh('energy_barrier_pane', makeRoundedBox(barrierW, barrierH, 0.045 * S, 0.012 * S, 1, 2.6), matBarrier, false));
        barrierMesh.position.set(0, capTopY + 0.38 * S, 0.22 * S);
        barrierMesh.userData.allowFloat = true;
        animGroup.add(barrierMesh);

        // Asymmetric Tactical Sensor / Comms Mast on Left Bastion Cap (+X)
        const mastX = bastionX + 0.10 * S;
        const mastZ = -0.32 * S;
        const mastBase = makeMesh('sensor_mast_base', makeRoundedBox(0.34 * S, 0.18 * S, 0.34 * S, 0.03 * S, 1, 2.5), matTrim);
        mastBase.position.set(mastX, capTopY + 0.07 * S, mastZ);
        makeStrutBetween('sensor_mast_pole', [mastX, capTopY + 0.12 * S, mastZ], [mastX, capTopY + 1.18 * S, mastZ], 0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const dishPts = [
            [0, 0],
            [0.24 * S, 0.08 * S],
            [0.26 * S, 0.11 * S],
            [0.06 * S, 0.05 * S],
            [0, 0.04 * S]
        ];
        const sensorDish = markNamedPart(makeMesh('sensor_radar_dish', makeLatheProfile(dishPts, 12, null, 35), matSteel));
        sensorDish.position.set(mastX, capTopY + 0.94 * S, mastZ + 0.08 * S);
        sensorDish.rotation.set(Math.PI * 0.42, -0.25, 0);
        const mastBeacon = makeMesh('sensor_top_beacon', makeFaceted(new THREE.OctahedronGeometry(0.075 * S, 0)), matEmissive, false);
        mastBeacon.position.set(mastX, capTopY + 1.24 * S, mastZ);
        animGroup.add(mastBase, sensorDish, mastBeacon);
    }

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, merlonTopY + 0.10 * S, -0.14 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.wallW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('snap_right', animGroup, [-L.wallW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([plinth, wallCore, frontGlacis], { name: 'col_wall_core', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([rearCatwalk, supplyCrate], { name: 'col_rear_catwalk', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}