// Asset: security_keycard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Tactical Access Keycard Pickup (handheld_showcase · vinyl_chibi)
// Key Features: 2-tone armored slab, RFID gold chip, faceted core_pivot, 512px front/back decals, optional bumpers & lanyard clip

export const meta = {
    id: 'security_keycard',
    name: 'Security Access Keycard',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'security_keycard', 'access_token'],
    sceneTags: ['keycard', 'security', 'access', 'scifi', 'tactical', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        clearanceTier: { type: 'select', group: 'style', default: 'alpha_gold', options: ['blue_sec', 'alpha_gold', 'crimson_omega'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardAspect: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasLanyardClip: { type: 'boolean', group: 'structure', default: true },
        hasArmorBumper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpha Level-4 Card',
            values: { clearanceTier: 'alpha_gold', accentColor: '', cardAspect: 1.0, hasLanyardClip: true, hasArmorBumper: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Standard Slim Pass',
            values: { clearanceTier: 'blue_sec', accentColor: '', cardAspect: 0.85, hasLanyardClip: false, hasArmorBumper: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Omega Master Keycard',
            values: { clearanceTier: 'crimson_omega', accentColor: '', cardAspect: 1.15, hasLanyardClip: true, hasArmorBumper: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Active Holo-Scan Mode',
            values: { clearanceTier: 'alpha_gold', accentColor: '#00E5FF', cardAspect: 1.05, hasLanyardClip: true, hasArmorBumper: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Armored Pass',
            values: { clearanceTier: 'crimson_omega', accentColor: '#FF3B6B', cardAspect: 1.20, hasLanyardClip: false, hasArmorBumper: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['biometric_card_reader', 'tactical_supply_crate', 'encrypted_data_drive', 'security_wall_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const clearanceTier = pick(options.clearanceTier, ['blue_sec', 'alpha_gold', 'crimson_omega'], 'alpha_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardAspect = clamp(options.cardAspect, 0.85, 1.20, 1.0);
    const hasLanyardClip = options.hasLanyardClip !== undefined ? Boolean(options.hasLanyardClip) : true;
    const hasArmorBumper = options.hasArmorBumper !== undefined ? Boolean(options.hasArmorBumper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ clearanceTier, accentColor, cardAspect, hasLanyardClip, hasArmorBumper, nightMode, scale: S });

    const rarityMap = { blue_sec: 'rare', alpha_gold: 'epic', crimson_omega: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[clearanceTier] || 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        blue_sec: {
            body: '#DCE6F2',
            chassis: '#2F3845',
            metal: '#B8C4D0',
            gold: '#D4A24C',
            lanyard: '#2F6FD6',
            led: '#00E5FF',
            banner: '#2458B8',
            tierCode: 'LVL-02',
            tierLabel: 'SECTOR ACCESS'
        },
        alpha_gold: {
            body: '#F2ECE1',
            chassis: '#2D323A',
            metal: '#B8C4D0',
            gold: '#E2B04A',
            lanyard: '#C98A2B',
            led: '#FF9E2C',
            banner: '#C4841D',
            tierCode: 'LVL-04',
            tierLabel: 'ALPHA CLEARANCE'
        },
        crimson_omega: {
            body: '#353B46',
            chassis: '#1E2229',
            metal: '#C2CCD6',
            gold: '#E6B84C',
            lanyard: '#B83242',
            led: '#FF3B6B',
            banner: '#C93B4B',
            tierCode: 'LVL-05',
            tierLabel: 'OMEGA OVERRIDE'
        }
    };
    const pal = PALETTES[clearanceTier] || PALETTES.alpha_gold;
    const ledHex = resolveHex(accentColor, pal.led);

    const cardW = 0.28 * cardAspect * S;
    const cardH = (0.39 / Math.sqrt(cardAspect)) * S;
    const cardD = 0.036 * S;
    const baseY = hasArmorBumper ? 0.012 * S : 0.0;

    const L = strictLayout({
        S,
        cardW,
        cardH,
        cardD,
        baseY,
        centerY: baseY + cardH * 0.5,
        rCorner: 0.022 * S,
        slotW: 0.088 * S,
        slotH: 0.020 * S,
        recessW: cardW * 0.78,
        recessH: cardH * 0.46,
        recessY: baseY + cardH * 0.54,
        rCore: 0.026 * S,
        rScrew: 0.008 * S,
        rRing: 0.022 * S,
        bumperThick: 0.014 * S
    });

    const matBody = makeMat('mat_keycard_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.42,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_keycard_chassis', 'secondary_trim', {
        color: pal.chassis,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_keycard_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_keycard_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLanyard = makeMat('mat_keycard_lanyard', 'cloth_accent', {
        color: pal.lanyard,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_keycard_glass', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLed = makeMat('mat_keycard_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_keycard_front_decal', (ctx, w, h) => {
        ctx.fillStyle = '#18202B';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = pal.banner;
        ctx.fillRect(0, 0, w, Math.round(h * 0.24));

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.tierCode, 28, Math.round(h * 0.12), w * 0.45);

        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(pal.tierLabel, w - 28, Math.round(h * 0.12), w * 0.48);

        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath();
            ctx.moveTo(gx, h * 0.26);
            ctx.lineTo(gx, h * 0.80);
            ctx.stroke();
        }

        const px = 34;
        const py = Math.round(h * 0.30);
        const pw = Math.round(w * 0.34);
        const ph = Math.round(h * 0.44);
        ctx.fillStyle = '#253142';
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(px, py, pw, ph);

        ctx.fillStyle = '#8FA8C8';
        ctx.beginPath();
        ctx.arc(px + pw * 0.5, py + ph * 0.36, pw * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px + pw * 0.5, py + ph * 0.96, pw * 0.36, Math.PI, Math.PI * 2);
        ctx.fill();

        const tx = px + pw + 26;
        ctx.fillStyle = '#E8F0F8';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ID: 884-AX', tx, py + 32, w - tx - 24);
        ctx.fillStyle = '#9BB0C9';
        ctx.font = '22px monospace';
        ctx.fillText('AUTH: VERIFIED', tx, py + 76, w - tx - 24);
        ctx.fillText('ZONE: CORE-09', tx, py + 114, w - tx - 24);
        ctx.fillStyle = ledHex;
        ctx.fillRect(tx, py + 144, w - tx - 30, 10);

        const by = Math.round(h * 0.82);
        ctx.fillStyle = '#E6EDF5';
        const bars = [8, 4, 12, 4, 6, 10, 4, 14, 6, 4, 8, 12, 4, 6, 10, 4, 8, 6, 12, 4];
        let bx = 34;
        for (let i = 0; i < bars.length; i++) {
            const bw = bars[i] * 2.1;
            if (bx + bw < w - 34) {
                ctx.fillRect(bx, by, bw, Math.round(h * 0.12));
            }
            bx += bw + 8;
        }
    }, {
        width: 512,
        height: 512,
        roughness: 0.28,
        metalness: 0.08,
        transparent: false,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 0.28
    });

    const matBackDecal = makeCanvasDecal('mat_keycard_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#202630';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#4B586B';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = '#D4DCE6';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ENCRYPTED TOKEN', 38, 64, w - 76);

        ctx.fillStyle = '#8A98AA';
        ctx.font = '20px monospace';
        ctx.fillText('FREQ: 13.56 MHZ', 38, 112, w - 76);
        ctx.fillText('SIG: SHA-512 OK', 38, 146, w - 76);

        const qx = 38;
        const qy = 196;
        const cell = 22;
        ctx.fillStyle = '#E6EEF7';
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const isCorner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
                const bit = ((r * 7 + c * 13 + r * c) % 3) === 0;
                if (isCorner || bit) {
                    ctx.fillRect(qx + c * cell, qy + r * cell, cell - 4, cell - 4);
                }
            }
        }

        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 4;
        for (let i = 0; i < 4; i++) {
            const ly = 220 + i * 44;
            ctx.beginPath();
            ctx.moveTo(266, ly);
            ctx.lineTo(380, ly);
            ctx.lineTo(410, ly - 14);
            ctx.lineTo(w - 42, ly - 14);
            ctx.stroke();
            ctx.fillStyle = pal.gold;
            ctx.beginPath();
            ctx.arc(w - 42, ly - 14, 7, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#A8B6C8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PROPERTY OF SECURITY OPS', 38, h - 52, w - 76);
    }, {
        width: 512,
        height: 512,
        roughness: 0.48,
        metalness: 0.06,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.clearanceTier] || PALETTES.alpha_gold;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_keycard_body) matByName.mat_keycard_body.color.set(p.body);
        if (matByName.mat_keycard_chassis) matByName.mat_keycard_chassis.color.set(p.chassis);
        if (matByName.mat_keycard_gold) matByName.mat_keycard_gold.color.set(p.gold);
        if (matByName.mat_keycard_lanyard) matByName.mat_keycard_lanyard.color.set(p.lanyard);
        if (matByName.mat_keycard_led) {
            matByName.mat_keycard_led.color.set(glow);
            setDayEmissive(matByName.mat_keycard_led, glow, 0.38);
            setNightEmissive(matByName.mat_keycard_led, glow, 1.50);
        }
    });

    // Primary card body & 2-tone edge seam band
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, L.rCorner, 2, 2.35));
    const bodyMesh = markNamedPart(makeMesh('keycard_main_body', bodyGeo, matBody));
    bodyMesh.position.set(0, L.centerY, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const edgeBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.008 * S, L.cardH + 0.008 * S, L.cardD * 0.42, L.rCorner * 1.04, 2, 2.35));
    const edgeBand = makeMesh('keycard_edge_band', edgeBandGeo, matChassis);
    edgeBand.position.set(0, L.centerY, 0);
    animGroup.add(edgeBand);
    edgeBandGeo.dispose();

    // Top spine & lanyard slot grommet
    const topSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.62, 0.012 * S, L.cardD * 0.72, 0.004 * S, 1, 2.4));
    const topSpine = makeMesh('keycard_top_spine', topSpineGeo, matMetal);
    topSpine.position.set(0, L.baseY + L.cardH + 0.002 * S, 0);
    animGroup.add(topSpine);
    topSpineGeo.dispose();

    const slotBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.018 * S, L.slotH + 0.014 * S, L.cardD + 0.010 * S, 0.006 * S, 1, 2.4));
    const slotBezel = markNamedPart(makeMesh('keycard_slot_bezel', slotBezelGeo, matMetal));
    slotBezel.position.set(0, L.baseY + L.cardH - 0.032 * S, 0);
    animGroup.add(slotBezel);
    slotBezelGeo.dispose();

    const slotCavityGeo = makeRoundedBox(L.slotW, L.slotH, L.cardD + 0.014 * S, 0.004 * S, 1, 2.3);
    const slotCavity = makeMesh('keycard_slot_cavity', slotCavityGeo, matChassis);
    slotCavity.position.set(0, L.baseY + L.cardH - 0.032 * S, 0);
    animGroup.add(slotCavity);
    slotCavityGeo.dispose();

    // Front recessed display frame & 512px ID decal
    const frontBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.recessW + 0.016 * S,
        L.recessH + 0.016 * S,
        0.014 * S,
        0.010 * S,
        0.006 * S,
        0.003 * S,
        { upAxis: '+z' }
    ));
    const frontBezel = markNamedPart(makeMesh('keycard_front_bezel', frontBezelGeo, matChassis));
    frontBezel.position.set(0, L.recessY, L.cardD * 0.5 + 0.005 * S);
    animGroup.add(frontBezel);
    frontBezelGeo.dispose();

    const frontPlateGeo = makeRoundedBox(L.recessW - 0.004 * S, L.recessH - 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const frontPlate = makeMesh('keycard_front_plate', frontPlateGeo, matChassis);
    frontPlate.position.set(0, L.recessY, L.cardD * 0.5 + 0.008 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    mountSurfaceDecal('keycard_front_decal', frontPlate, matFrontDecal, [L.recessW - 0.010 * S, L.recessH - 0.010 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Top-front LED status bar housing & 3 indicator pips
    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.64, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.4));
    const ledHousing = makeMesh('keycard_led_housing', ledHousingGeo, matChassis);
    ledHousing.position.set(0, L.baseY + L.cardH - 0.072 * S, L.cardD * 0.5 + 0.003 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const pipGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * 0.048 * S;
        const pip = makeMesh(`keycard_led_pip_${i + 1}`, pipGeo, matLed, false);
        pip.position.set(px, L.baseY + L.cardH - 0.072 * S, L.cardD * 0.5 + 0.007 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // Lower-left gold RFID smart-chip assembly
    const chipX = -L.cardW * 0.22;
    const chipY = L.baseY + L.cardH * 0.17;
    const chipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.056 * S, 0.010 * S, 0.005 * S, 1, 2.4));
    const chipBase = markNamedPart(makeMesh('keycard_chip_frame', chipBaseGeo, matChassis));
    chipBase.position.set(chipX, chipY, L.cardD * 0.5 + 0.003 * S);
    animGroup.add(chipBase);
    chipBaseGeo.dispose();

    const padGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.3);
    for (const [idx, ox, oy] of [
        [1, -0.016, 0.012],
        [2, 0.016, 0.012],
        [3, -0.016, -0.012],
        [4, 0.016, -0.012]
    ]) {
        const pad = makeMesh(`keycard_chip_pad_${idx}`, padGeo, matGold);
        pad.position.set(chipX + ox * S, chipY + oy * S, L.cardD * 0.5 + 0.007 * S);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // Lower-right standard core_pivot holographic biometric core
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [
        L.cardW * 0.22,
        chipY,
        L.cardD * 0.5 + 0.006 * S
    ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] }
    });
    markNamedPart(corePivot);

    const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S],
        [L.rCore * 1.28, -0.004 * S],
        [L.rCore * 1.34, 0.004 * S],
        [L.rCore * 1.12, 0.010 * S],
        [L.rCore * 0.88, 0.004 * S],
        [0, 0.004 * S]
    ], 16));
    const coreBezel = makeMesh('keycard_core_bezel', coreBezelGeo, matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemRaw = new THREE.OctahedronGeometry(L.rCore * 0.72, 0);
    coreGemRaw.scale(1.0, 1.0, 0.52);
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(coreGemRaw, true));
    const coreGem = markNamedPart(makeMesh('keycard_core_gem', coreGemGeo, matLed, false));
    coreGem.position.set(0, 0, 0.006 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, 0.015 * S],
        [L.rCore * 0.58, 0.013 * S],
        [L.rCore * 0.96, 0.007 * S],
        [L.rCore * 1.06, 0.002 * S],
        [0, 0.002 * S]
    ], 14);
    const coreLens = makeMesh('keycard_core_lens', coreLensGeo, matGlass, false);
    coreLens.rotation.x = Math.PI * 0.5;
    corePivot.add(coreLens);
    coreLensGeo.dispose();

    // Side reader contact rails (visible in front_34, back_34, top_down)
    const sideContactGeo = makeRoundedBox(0.008 * S, L.cardH * 0.28, L.cardD * 0.36, 0.002 * S, 1, 2.3);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const contact = makeMesh(`keycard_side_contact_${sideTag}`, sideContactGeo, matGold);
        contact.position.set(sgn * (L.cardW * 0.5 + 0.003 * S), L.baseY + L.cardH * 0.30, 0);
        animGroup.add(contact);
    }
    sideContactGeo.dispose();

    // Back-3/4 details: magnetic stripe, back info plate + 512px decal, 4 Torx fasteners
    const magStripeGeo = makeRoundedBox(0.046 * S, L.cardH * 0.80, 0.008 * S, 0.003 * S, 1, 2.3);
    const magStripe = markNamedPart(makeMesh('keycard_mag_stripe', magStripeGeo, matChassis));
    magStripe.position.set(L.cardW * 0.30, L.centerY, -(L.cardD * 0.5 + 0.003 * S));
    animGroup.add(magStripe);
    magStripeGeo.dispose();

    const backPlateGeo = makeRoundedBox(L.cardW * 0.54, L.cardH * 0.62, 0.008 * S, 0.003 * S, 1, 2.3);
    const backPlate = markNamedPart(makeMesh('keycard_back_plate', backPlateGeo, matChassis));
    backPlate.position.set(-L.cardW * 0.14, L.centerY, -(L.cardD * 0.5 + 0.003 * S));
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('keycard_back_decal', backPlate, matBackDecal, [L.cardW * 0.48, L.cardH * 0.56], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    const screwGeo = makeLatheProfile([
        [0, 0],
        [L.rScrew, 0],
        [L.rScrew * 0.88, 0.005 * S],
        [0, 0.006 * S]
    ], 8);
    for (const [idx, sx, sy] of [
        [1, -0.38, 0.86],
        [2, 0.38, 0.86],
        [3, -0.38, 0.12],
        [4, 0.38, 0.12]
    ]) {
        const screw = makeMesh(`keycard_rear_screw_${idx}`, screwGeo, matMetal);
        screw.rotation.x = -Math.PI * 0.5;
        screw.position.set(L.cardW * sx, L.baseY + L.cardH * sy, -(L.cardD * 0.5 + 0.001 * S));
        animGroup.add(screw);
    }
    screwGeo.dispose();

    // Optional armored corner bumpers, side grip ribs, and bottom dock rail
    if (hasArmorBumper) {
        const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.86, 0.022 * S, L.cardD + 0.018 * S, 0.007 * S, 2, 2.4));
        const dockMesh = markNamedPart(makeMesh('keycard_bottom_dock', dockGeo, matChassis));
        dockMesh.position.set(0, L.baseY - 0.001 * S, 0);
        animGroup.add(dockMesh);
        dockGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.cardD + 0.016 * S, 0.012 * S, 2, 2.4));
        for (const [tag, bx, by] of [
            ['tl', -L.cardW * 0.44, L.baseY + L.cardH - 0.018 * S],
            ['tr', L.cardW * 0.44, L.baseY + L.cardH - 0.018 * S],
            ['bl', -L.cardW * 0.44, L.baseY + 0.018 * S],
            ['br', L.cardW * 0.44, L.baseY + 0.018 * S]
        ]) {
            const bumper = makeMesh(`keycard_bumper_${tag}`, bumperGeo, matChassis);
            bumper.position.set(bx, by, 0);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperThick, L.cardH * 0.46, L.cardD + 0.010 * S, 0.005 * S, 1, 2.3));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const rail = makeMesh(`keycard_side_rail_${sideTag}`, railGeo, matMetal);
            rail.position.set(sgn * (L.cardW * 0.5 + 0.003 * S), L.baseY + L.cardH * 0.62, 0);
            animGroup.add(rail);
        }
        railGeo.dispose();
    }

    // Optional articulated lanyard clip & braided strap loop
    if (hasLanyardClip) {
        const clipPivot = mountPivotAtLocal('clip_pivot', animGroup, [0, L.baseY + L.cardH - 0.022 * S, 0], {
            role: 'accessory_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-20, 20] }
        });
        markNamedPart(clipPivot);

        const strapLoopPts = [
            [0, -0.006 * S, L.cardD * 0.5 + 0.006 * S],
            [0, 0.036 * S, L.cardD * 0.46],
            [0, 0.056 * S, 0],
            [0, 0.036 * S, -L.cardD * 0.46],
            [0, -0.006 * S, -(L.cardD * 0.5 + 0.006 * S)]
        ];
        const strapLoopGeo = makeTaperedTube(strapLoopPts, 0.007 * S, 12, 8, { profile: 'strap', aspect: 2.2 });
        clipPivot.add(makeMesh('keycard_clip_strap', strapLoopGeo, matLanyard));
        strapLoopGeo.dispose();

        const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.034 * S, 0.024 * S, 0.006 * S, 1, 2.4));
        const clipBody = markNamedPart(makeMesh('keycard_clip_body', clipBodyGeo, matMetal));
        clipBody.position.set(0, 0.068 * S, 0);
        clipPivot.add(clipBody);
        clipBodyGeo.dispose();

        const clipLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.3));
        const clipLever = makeMesh('keycard_clip_lever', clipLeverGeo, matGold);
        clipLever.position.set(0, 0.074 * S, 0.013 * S);
        clipLever.rotation.x = -0.22;
        clipPivot.add(clipLever);
        clipLeverGeo.dispose();

        const ringPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0.098 * S + Math.sin(a) * L.rRing, 0]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0045 * S, 16, 8, { closed: true });
        clipPivot.add(makeMesh('keycard_swivel_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const lanyardArchPts = [
            [-0.014 * S, 0.114 * S, 0],
            [-0.048 * S, 0.148 * S, -0.008 * S],
            [0, 0.168 * S, -0.016 * S],
            [0.048 * S, 0.148 * S, -0.008 * S],
            [0.014 * S, 0.114 * S, 0]
        ];
        const lanyardArchGeo = makeTaperedTube(lanyardArchPts, 0.008 * S, 14, 8, { profile: 'strap', aspect: 1.9 });
        clipPivot.add(markNamedPart(makeMesh('keycard_lanyard_loop', lanyardArchGeo, matLanyard)));
        lanyardArchGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.3));
        const clasp = makeMesh('keycard_lanyard_clasp', claspGeo, matChassis);
        clasp.position.set(0, 0.116 * S, 0);
        clipPivot.add(clasp);
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_keycard_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}