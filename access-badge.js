// Asset: access_badge | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi security access badge pickup with RFID chip, glowing clearance LED,
// rear magnetic stripe & alligator clip, optional armored corner-bumper case, and woven lanyard.

export const meta = {
    id: 'access_badge',
    name: 'Security Access Badge',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'keycard_access', 'clue_evidence'],
    sceneTags: ['access_badge', 'keycard', 'id_card', 'security', 'lanyard', 'loot', 'pickup', 'detective', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        clearanceTier: { type: 'select', group: 'style', default: 'level_3', options: ['visitor', 'level_3', 'executive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardAspect: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        hasArmoredCase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Level 3 Security Pass', values: { clearanceTier: 'level_3', accentColor: '', cardAspect: 1.0, hasLanyard: true, hasArmoredCase: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Visitor Card', values: { clearanceTier: 'visitor', accentColor: '', cardAspect: 0.85, hasLanyard: false, hasArmoredCase: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Executive Master Pass', values: { clearanceTier: 'executive', accentColor: '', cardAspect: 1.18, hasLanyard: true, hasArmoredCase: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Active RFID Scan', values: { clearanceTier: 'level_3', accentColor: '#00E5FF', cardAspect: 1.05, hasLanyard: true, hasArmoredCase: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Pocket Badge', values: { clearanceTier: 'executive', accentColor: '#FF3B6B', cardAspect: 0.95, hasLanyard: false, hasArmoredCase: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['security_card_reader', 'detective_evidence_kit', 'encrypted_data_drive', 'visitor_pass_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const clearanceTier = pick(options.clearanceTier, ['visitor', 'level_3', 'executive'], 'level_3');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardAspect = clamp(options.cardAspect, 0.85, 1.20, 1.0);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const hasArmoredCase = options.hasArmoredCase !== undefined ? Boolean(options.hasArmoredCase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ clearanceTier, accentColor, cardAspect, hasLanyard, hasArmoredCase, nightMode, scale: S });

    const tierRarity = clearanceTier === 'executive' ? 'legendary' : (clearanceTier === 'level_3' ? 'epic' : 'rare');
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: tierRarity
    });

    const PALETTES = {
        visitor: { card: '#EEF5FB', trim: '#525964', lanyard: '#3B8C5A', metal: '#B8C4D0', led: '#00E5FF', label: 'VISITOR', code: 'LVL-01' },
        level_3: { card: '#E8EFF7', trim: '#2E333B', lanyard: '#2F6FD6', metal: '#B8C4D0', led: '#00E5FF', label: 'SECURITY', code: 'LVL-03' },
        executive: { card: '#2A2F38', trim: '#1E2229', lanyard: '#C93B4B', metal: '#D4A24C', led: '#FF9E2C', label: 'DIRECTOR', code: 'LVL-05' }
    };
    const pal = PALETTES[clearanceTier] || PALETTES.level_3;
    const ledHex = resolveHex(accentColor, pal.led);
    const lanyardHex = resolveHex(accentColor, pal.lanyard);

    const cardWVal = 0.22 * S;
    const cardHVal = 0.30 * cardAspect * S;
    const cardDVal = 0.026 * S;
    const baseHVal = 0.022 * S;
    const headerHVal = 0.044 * S;
    const cardCenterYVal = baseHVal + cardHVal * 0.5 - 0.006 * S;
    const cardTopYVal = cardCenterYVal + cardHVal * 0.5;

    const L = strictLayout({
        S,
        cardW: cardWVal,
        cardH: cardHVal,
        cardD: cardDVal,
        baseH: baseHVal,
        headerH: headerHVal,
        cardCenterY: cardCenterYVal,
        cardTopY: cardTopYVal,
        bezelW: cardWVal * 0.88,
        bezelH: cardHVal * 0.68,
        bezelY: cardCenterYVal + 0.008 * S,
        ledY: cardTopYVal - 0.022 * S,
        ledZ: cardDVal * 0.5 + 0.007 * S,
        rGrommet: 0.015 * S,
        rRivet: 0.0075 * S
    });

    const matCard = makeMat('mat_badge_card', 'primary_surface', {
        color: pal.card,
        roughness: 0.44,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_badge_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.56,
        metalness: 0.10,
        microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_badge_rubber', 'secondary_trim', {
        color: '#2B3038',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matLanyard = makeMat('mat_badge_lanyard', 'cloth_accent', {
        color: lanyardHex,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_badge_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_badge_gold', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matMagStripe = makeMat('mat_badge_magstripe', 'secondary_trim', {
        color: '#1C2026',
        roughness: 0.18,
        metalness: 0.10
    });
    const matLed = makeMat('mat_badge_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_badge_glass', 'glass_clear', {
        color: '#CFEFFF',
        roughness: 0.09,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const frontDecalMat = makeCanvasDecal('mat_badge_front_decal', (ctx, w, h) => {
        const isDark = clearanceTier === 'executive';
        ctx.fillStyle = isDark ? '#232832' : '#F7FAFD';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = lanyardHex;
        ctx.fillRect(0, 0, w, h * 0.20);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.label, 28, h * 0.135, w * 0.62);

        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pal.code, w - 26, h * 0.135, w * 0.30);

        // Portrait frame & stylized vinyl silhouette
        const px = 28, py = h * 0.26, pw = w * 0.36, ph = h * 0.42;
        ctx.fillStyle = isDark ? '#323A46' : '#DCE8F5';
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = lanyardHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(px, py, pw, ph);

        ctx.fillStyle = isDark ? '#9AA8BA' : '#526275';
        ctx.beginPath();
        ctx.arc(px + pw * 0.5, py + ph * 0.38, pw * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px + pw * 0.5, py + ph * 0.96, pw * 0.36, Math.PI, 0);
        ctx.fill();

        // Credential fields
        const tx = px + pw + 24;
        ctx.fillStyle = isDark ? '#E8EFF7' : '#1E242C';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('A. CHEN', tx, py + 44, w - tx - 24);

        ctx.fillStyle = isDark ? '#9BA6B8' : '#5B6573';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('ID: 0482-99B', tx, py + 84, w - tx - 24);
        ctx.fillText('SECTOR 07', tx, py + 118, w - tx - 24);

        // Hologram seal circle
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w - 72, py + ph - 36, 30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = ledHex;
        ctx.beginPath();
        ctx.arc(w - 72, py + ph - 36, 12, 0, Math.PI * 2);
        ctx.fill();

        // Bottom clearance stripe & micro-bars
        ctx.fillStyle = isDark ? '#171B22' : '#E3EBF3';
        ctx.fillRect(28, h * 0.74, w - 56, h * 0.18);
        ctx.fillStyle = isDark ? '#D0DAE8' : '#262D36';
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 10 : ((i % 2 === 0) ? 6 : 4);
            ctx.fillRect(44 + i * 17, h * 0.77, bw, h * 0.11);
        }
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.04, transparent: false });

    const backDecalMat = makeCanvasDecal('mat_badge_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#222830';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('AUTHORIZED PERSONNEL', 28, 52, w - 160);
        ctx.font = '20px monospace';
        ctx.fillStyle = '#525964';
        ctx.fillText('RFID-HF // 13.56 MHz', 28, 86, w - 160);
        ctx.fillText('SN: OP3D-7741-SEC', 28, 118, w - 160);

        // QR grid matrix
        const qx = w - 124, qy = 30, qs = 92;
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(qx, qy, qs, qs);
        ctx.fillStyle = '#F2F5F9';
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 5; c++) {
                if ((r + c) % 2 === 0 || (r === 2 && c === 2)) {
                    ctx.fillRect(qx + 8 + c * 16, qy + 8 + r * 16, 12, 12);
                }
            }
        }

        // Bottom barcode
        ctx.fillStyle = '#181C22';
        for (let i = 0; i < 30; i++) {
            const bw = (i % 4 === 0) ? 9 : ((i % 2 === 0) ? 5 : 3);
            ctx.fillRect(28 + i * 15, h - 94, bw, 66);
        }
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.clearanceTier] || PALETTES.level_3;
        const g = rHex(applied.accentColor, p.led);
        const lCol = rHex(applied.accentColor, p.lanyard);
        if (matByName.mat_badge_card) matByName.mat_badge_card.color.set(p.card);
        if (matByName.mat_badge_trim) matByName.mat_badge_trim.color.set(p.trim);
        if (matByName.mat_badge_metal) matByName.mat_badge_metal.color.set(p.metal);
        if (matByName.mat_badge_lanyard) matByName.mat_badge_lanyard.color.set(lCol);
        if (matByName.mat_badge_led) {
            matByName.mat_badge_led.color.set(g);
            setDayEmissive(matByName.mat_badge_led, g, 0.42);
            setNightEmissive(matByName.mat_badge_led, g, 1.50);
        }
    });

    // 1. Grounded rubberized bottom stabilizer foot (y = 0 flush contact)
    const footW = L.cardW + (hasArmoredCase ? 0.024 * S : 0.010 * S);
    const footD = L.cardD + (hasArmoredCase ? 0.028 * S : 0.020 * S);
    const footGeo = makeRoundedBox(footW, L.baseH, footD, 0.008 * S, { segments: 2, smoothness: 2.2 });
    const footMesh = makeMesh('badge_base_foot', footGeo, matRubber);
    footMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(markNamedPart(footMesh));
    footGeo.dispose();

    // 2. Primary sculpted polycarbonate badge body
    const cardGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.016 * S, { segments: 3, smoothness: 2.35 })
    );
    const cardMesh = makeMesh('badge_card_core', cardGeo, matCard);
    cardMesh.position.set(0, L.cardCenterY, 0);
    animGroup.add(markNamedPart(cardMesh));
    cardGeo.dispose();

    // 3. Recessed front bezel frame + unobstructed ID faceplate + 512px front decal
    const bezelGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.bezelW, L.bezelH, 0.014 * S, 0.011 * S, 0.006 * S, 0.0025 * S, { face: '+z' })
    );
    const bezelMesh = makeMesh('badge_front_bezel', bezelGeo, matTrim);
    bezelMesh.position.set(0, L.bezelY, L.cardD * 0.5 + 0.003 * S);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    const plateGeo = makeRoundedBox(L.bezelW - 0.024 * S, L.bezelH - 0.024 * S, 0.006 * S, 0.003 * S, { segments: 2, smoothness: 2.2 });
    const plateMesh = makeMesh('badge_front_plate', plateGeo, matCard);
    plateMesh.position.set(0, L.bezelY, L.cardD * 0.5 + 0.005 * S);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    mountSurfaceDecal('badge_id_decal', plateMesh, frontDecalMat, [L.bezelW - 0.030 * S, L.bezelH - 0.030 * S], {
        face: '+z',
        surfaceOffset: 0.0035,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 4. Lower front chin: gold-plated EMV / RFID smart chip + metallic contact trim
    const chinY = L.cardCenterY - L.cardH * 0.39;
    const chipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.008 * S, 0.003 * S, 2, 2.2));
    const chipMesh = makeMesh('badge_rfid_chip', chipBaseGeo, matGold);
    chipMesh.position.set(-L.cardW * 0.24, chinY, L.cardD * 0.5 + 0.003 * S);
    animGroup.add(markNamedPart(chipMesh));
    chipBaseGeo.dispose();

    const chipPadGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.005 * S, 0.0015 * S, 1, 2.0);
    const chipPad = makeMesh('badge_rfid_chip_core', chipPadGeo, matTrim);
    chipPad.position.set(-L.cardW * 0.24, chinY, L.cardD * 0.5 + 0.0065 * S);
    animGroup.add(chipPad);
    chipPadGeo.dispose();

    const chinBarGeo = makeRoundedBox(0.082 * S, 0.012 * S, 0.007 * S, 0.003 * S, 2, 2.2);
    const chinBar = makeMesh('badge_front_vent_bar', chinBarGeo, matMetal);
    chinBar.position.set(L.cardW * 0.16, chinY, L.cardD * 0.5 + 0.0025 * S);
    animGroup.add(chinBar);
    chinBarGeo.dispose();

    // 5. Top LED status beacon under core_pivot (localized <= 10% emissive accent)
    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.022 * S, 0.012 * S, 0.005 * S, 2, 2.2));
    const ledHousing = makeMesh('badge_led_housing', ledHousingGeo, matTrim);
    ledHousing.position.set(0, L.ledY, L.cardD * 0.5 + 0.003 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.ledY, L.ledZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-15, 15] }
    });
    const ledCoreGeo = makeRoundedBox(0.072 * S, 0.010 * S, 0.006 * S, 0.003 * S, 2, 2.2);
    corePivot.add(markNamedPart(makeMesh('badge_led_core', ledCoreGeo, matLed, false)));
    ledCoreGeo.dispose();

    const ledLensGeo = makeRoundedBox(0.080 * S, 0.014 * S, 0.008 * S, 0.004 * S, 2, 2.2);
    const ledLens = makeMesh('badge_led_lens', ledLensGeo, matGlass, false);
    ledLens.position.set(0, 0, 0.0025 * S);
    corePivot.add(ledLens);
    ledLensGeo.dispose();

    // 6. Back-3/4 Polish: magnetic stripe, rear alligator clip, and lower barcode plate
    const magGeo = makeRoundedBox(L.cardW * 0.90, 0.032 * S, 0.009 * S, 0.0025 * S, 1, 2.1);
    const magMesh = makeMesh('badge_mag_stripe', magGeo, matMagStripe);
    magMesh.position.set(0, L.cardCenterY + L.cardH * 0.30, -(L.cardD * 0.5 + 0.0025 * S));
    animGroup.add(markNamedPart(magMesh));
    magGeo.dispose();

    const backPlateGeo = makeRoundedBox(L.cardW * 0.80, L.cardH * 0.33, 0.008 * S, 0.003 * S, 2, 2.2);
    const backPlate = makeMesh('badge_back_plate', backPlateGeo, matCard);
    backPlate.position.set(0, L.cardCenterY - L.cardH * 0.24, -(L.cardD * 0.5 + 0.003 * S));
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('badge_back_decal', backPlate, backDecalMat, [L.cardW * 0.74, L.cardH * 0.29], {
        face: '-z',
        surfaceOffset: 0.0035,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Rear brushed-metal belt/pocket spring clip
    const clipY = L.cardCenterY + L.cardH * 0.06;
    const clipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.2));
    const clipMount = makeMesh('badge_rear_clip_mount', clipMountGeo, matMetal);
    clipMount.position.set(0, clipY, -(L.cardD * 0.5 + 0.005 * S));
    animGroup.add(markNamedPart(clipMount));
    clipMountGeo.dispose();

    const clipArmPts = [
        [0, clipY + 0.012 * S, -(L.cardD * 0.5 + 0.012 * S)],
        [0, clipY + 0.004 * S, -(L.cardD * 0.5 + 0.028 * S)],
        [0, clipY - 0.048 * S, -(L.cardD * 0.5 + 0.024 * S)],
        [0, clipY - 0.062 * S, -(L.cardD * 0.5 + 0.012 * S)]
    ];
    const clipArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipArmPts, [0.014 * S, 0.015 * S, 0.013 * S, 0.011 * S], 12, 8, { profile: 'strap', widthHint: [1, 0, 0] }));
    animGroup.add(makeMesh('badge_rear_clip_arm', clipArmGeo, matMetal));
    clipArmGeo.dispose();

    const clipPinGeo = makeLatheProfile([
        [0, -0.026 * S], [0.006 * S, -0.026 * S], [0.006 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const clipPin = makeMesh('badge_rear_clip_pin', clipPinGeo, matGold);
    clipPin.rotation.z = Math.PI * 0.5;
    clipPin.position.set(0, clipY + 0.004 * S, -(L.cardD * 0.5 + 0.016 * S));
    animGroup.add(clipPin);
    clipPinGeo.dispose();

    // 7. Top header bridge & brass lanyard grommet
    const headerGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.cardW * 0.52, L.headerH, L.cardD * 1.18, 0.012 * S, { segments: 2, smoothness: 2.3 })
    );
    const headerMesh = makeMesh('badge_top_header', headerGeo, matTrim);
    headerMesh.position.set(0, L.cardTopY + L.headerH * 0.28, 0);
    animGroup.add(markNamedPart(headerMesh));
    headerGeo.dispose();

    const grommetY = L.cardTopY + L.headerH * 0.44;
    const grommetPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        grommetPts.push([Math.cos(a) * L.rGrommet, grommetY + Math.sin(a) * L.rGrommet * 0.72, 0]);
    }
    const grommetGeo = bakeConvexEdgeHighlight(makeTaperedTube(grommetPts, 0.0055 * S, 16, 8, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('badge_top_grommet', grommetGeo, matGold)));
    grommetGeo.dispose();

    // 8. Optional Armored Tactical Case (corner bumpers, side rails, hex rivets, asymmetric RFID pod)
    if (hasArmoredCase) {
        const bumperW = 0.044 * S, bumperH = 0.046 * S, bumperD = L.cardD + 0.018 * S;
        const bumperGeo = makeRoundedBox(bumperW, bumperH, bumperD, 0.012 * S, { segments: 2, smoothness: 2.3 });
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, bumperD + 0.008 * S, 6);
        const corners = [
            [-1, 1], [1, 1], [-1, -1], [1, -1]
        ];
        for (const [ci, [sx, sy]] of corners.entries()) {
            const cx = sx * (L.cardW * 0.5 - 0.006 * S);
            const cy = L.cardCenterY + sy * (L.cardH * 0.5 - 0.008 * S);
            const bump = makeMesh(`badge_corner_bumper_${ci + 1}`, bumperGeo, matRubber);
            bump.position.set(cx, cy, 0);
            animGroup.add(bump);

            const riv = makeMesh(`badge_corner_rivet_${ci + 1}`, rivetGeo, matGold);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(cx + sx * 0.004 * S, cy + sy * 0.004 * S, 0);
            animGroup.add(riv);
        }
        bumperGeo.dispose();
        rivetGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.cardH * 0.62, L.cardD + 0.012 * S, 0.006 * S, 2, 2.2));
        for (const [si, sx] of [-1, 1].entries()) {
            const rail = makeMesh(`badge_side_rail_${si === 0 ? 'l' : 'r'}`, railGeo, matTrim);
            rail.position.set(sx * (L.cardW * 0.5 + 0.003 * S), L.cardCenterY, 0);
            animGroup.add(rail);
        }
        railGeo.dispose();

        // Asymmetric right-side RFID transceiver pod (+X side) for silhouette distinction
        const podX = L.cardW * 0.5 + 0.018 * S;
        const podY = L.cardCenterY + L.cardH * 0.14;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.032 * S, 0.008 * S, 2, 2.2));
        const podMesh = makeMesh('badge_rfid_pod', podGeo, matTrim);
        podMesh.position.set(podX, podY, 0);
        animGroup.add(markNamedPart(podMesh));
        podGeo.dispose();

        const antGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.006 * S, 0.032 * S], [0.009 * S, 0.038 * S], [0, 0.042 * S]
        ], 10);
        const antMesh = makeMesh('badge_rfid_antenna', antGeo, matMetal);
        antMesh.position.set(podX + 0.002 * S, podY + 0.030 * S, 0);
        animGroup.add(antMesh);
        antGeo.dispose();

        const dotGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const dotMesh = makeMesh('badge_rfid_pod_led', dotGeo, matLed, false);
        dotMesh.position.set(podX + 0.012 * S, podY + 0.012 * S, 0.006 * S);
        animGroup.add(dotMesh);
        dotGeo.dispose();
    }

    // 9. Optional Woven Lanyard, Swivel Clasp & Breakaway Buckle
    if (hasLanyard) {
        const ringBaseY = grommetY + L.rGrommet * 0.55;
        const ringPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([0, ringBaseY + 0.014 * S + Math.sin(a) * 0.016 * S, Math.cos(a) * 0.014 * S]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0045 * S, 16, 8, { closed: true }));
        animGroup.add(makeMesh('badge_clasp_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const swivelBaseY = ringBaseY + 0.024 * S;
        const swivelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.020 * S],
            [0.013 * S, 0.030 * S], [0.011 * S, 0.044 * S], [0, 0.046 * S]
        ], 12));
        const swivelMesh = makeMesh('badge_swivel_clasp', swivelGeo, matMetal);
        swivelMesh.position.set(0, swivelBaseY, 0);
        animGroup.add(markNamedPart(swivelMesh));
        swivelGeo.dispose();

        const crimpY = swivelBaseY + 0.050 * S;
        const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.2));
        const crimpMesh = makeMesh('badge_lanyard_crimp', crimpGeo, matGold);
        crimpMesh.position.set(0, crimpY, 0);
        animGroup.add(crimpMesh);
        crimpGeo.dispose();

        const loopPts = [
            [-0.008 * S, crimpY + 0.004 * S, 0.002 * S],
            [-0.042 * S, crimpY + 0.052 * S, -0.010 * S],
            [-0.056 * S, crimpY + 0.112 * S, -0.024 * S],
            [0, crimpY + 0.146 * S, -0.032 * S],
            [0.056 * S, crimpY + 0.112 * S, -0.024 * S],
            [0.042 * S, crimpY + 0.052 * S, -0.010 * S],
            [0.008 * S, crimpY + 0.004 * S, 0.002 * S]
        ];
        const strapGeo = makeTaperedTube(loopPts, 0.013 * S, 24, 8, {
            profile: 'strap',
            aspect: 0.38,
            widthHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh('badge_lanyard_strap', strapGeo, matLanyard)));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.2));
        const buckleMesh = makeMesh('badge_lanyard_buckle', buckleGeo, matTrim);
        buckleMesh.position.set(0, crimpY + 0.146 * S, -0.032 * S);
        animGroup.add(buckleMesh);
        buckleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_badge_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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