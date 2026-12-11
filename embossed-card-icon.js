// Asset: embossed_card_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'embossed_card_icon',
    name: 'Embossed Card Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'fintech_badge'],
    sceneTags: ['ui', 'icon', 'card', 'embossed', 'fintech', 'payment', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_titanium', options: ['cobalt_titanium', 'obsidian_gold', 'emerald_glass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasSecurityShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Titanium Card',
            values: { colorway: 'cobalt_titanium', accentColor: '', extrudeDepth: 0.18, hasOrbitRing: true, hasSecurityShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Slim Card',
            values: { colorway: 'emerald_glass', accentColor: '', extrudeDepth: 0.14, hasOrbitRing: false, hasSecurityShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Gold Vault',
            values: { colorway: 'obsidian_gold', accentColor: '', extrudeDepth: 0.24, hasOrbitRing: true, hasSecurityShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night NFC Telemetry',
            values: { colorway: 'cobalt_titanium', accentColor: '#00E5FF', extrudeDepth: 0.20, hasOrbitRing: true, hasSecurityShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Gold Emblem',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', extrudeDepth: 0.18, hasOrbitRing: false, hasSecurityShield: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['contactless_wallet_icon', 'shield_vault_badge', 'analytics_bar_icon', 'coin_stack_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_titanium', 'obsidian_gold', 'emerald_glass'], 'cobalt_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.24, 0.18);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasSecurityShield = options.hasSecurityShield !== undefined ? Boolean(options.hasSecurityShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasSecurityShield, nightMode, scale: S });

    const PALETTES = {
        cobalt_titanium: {
            card: '#2458B8',
            cardInner: '#1B3F8A',
            metal: '#C2CDD9',
            chipGold: '#D4A24C',
            plinth: '#232832',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        obsidian_gold: {
            card: '#2A2E38',
            cardInner: '#1E2129',
            metal: '#D4A24C',
            chipGold: '#E6BD6A',
            plinth: '#1C1A19',
            glass: '#F3D299',
            glow: '#FF9E2C'
        },
        emerald_glass: {
            card: '#2C7A5B',
            cardInner: '#1F5943',
            metal: '#D6E2EC',
            chipGold: '#D4A24C',
            plinth: '#222D2B',
            glass: '#A4F0D8',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.86 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        cardW: 0.96 * S,
        cardH: 0.62 * S,
        cardD: extrudeDepth * S,
        cardY: (0.15 + 0.14 + 0.31) * S,
        recessD: 0.044 * S,
        recessInset: 0.024 * S,
        frontFloorZ: (extrudeDepth * 0.5 + 0.006) * S,
        rearFloorZ: (-extrudeDepth * 0.5 - 0.006) * S,
        rOrbit: 0.58 * S,
        rBead: 0.032 * S,
        rGem: 0.072 * S
    });

    const matCard = makeMat('mat_card_body', 'primary_surface', {
        color: pal.card,
        roughness: 0.28,
        metalness: 0.14,
        hdrClearcoat: 0.72,
        hdrClearcoatRoughness: 0.16
    });
    const matCardRecess = makeMat('mat_card_recess', 'primary_surface', {
        color: pal.cardInner,
        roughness: 0.42,
        metalness: 0.10,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_card_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matChip = makeMat('mat_card_chip_gold', 'metal_hardware', {
        color: pal.chipGold,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_card_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMagstripe = makeMat('mat_card_magstripe', 'secondary_trim', {
        color: '#1A1E26',
        roughness: 0.32,
        metalness: 0.36
    });
    const matGlass = makeMat('mat_card_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_card_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_card_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NFC · PAY', 38, h * 0.42, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(38, h * 0.68, w * 0.42, 14);
        ctx2d.beginPath();
        ctx2d.arc(w - 58, h * 0.5, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 160,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matCardFaceDecal = makeCanvasDecal('mat_card_face_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx2d.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.82, h * 0.18, 48 + i * 32, Math.PI * 0.5, Math.PI * 1.15);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(255,255,255,0.75)';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PLATINUM', 36, 48, 220);
        ctx2d.fillStyle = 'rgba(255,255,255,0.45)';
        ctx2d.font = '600 18px sans-serif';
        ctx2d.fillText('VALID THRU', w * 0.54, h * 0.72, 130);
    }, {
        width: 512,
        height: 320,
        roughness: 0.36,
        metalness: 0.12
    });

    const matRearSigDecal = makeCanvasDecal('mat_card_rear_sig_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 4;
        for (let y = 18; y < h - 12; y += 22) {
            ctx2d.beginPath();
            ctx2d.moveTo(14, y);
            ctx2d.lineTo(w * 0.72, y);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w * 0.75, 10, w * 0.22, h - 20);
        ctx2d.fillStyle = '#1E2430';
        ctx2d.font = 'italic bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('842', w * 0.86, h * 0.52, w * 0.20);
    }, {
        width: 512,
        height: 128,
        transparent: false,
        roughness: 0.74,
        metalness: 0.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_body) matByName.mat_card_body.color.set(p.card);
        if (matByName.mat_card_recess) matByName.mat_card_recess.color.set(p.cardInner);
        if (matByName.mat_card_metal) matByName.mat_card_metal.color.set(p.metal);
        if (matByName.mat_card_chip_gold) matByName.mat_card_chip_gold.color.set(p.chipGold);
        if (matByName.mat_card_plinth) matByName.mat_card_plinth.color.set(p.plinth);
        if (matByName.mat_card_glass) matByName.mat_card_glass.color.set(p.glass);
        if (matByName.mat_card_glow) {
            matByName.mat_card_glow.color.set(g);
            setDayEmissive(matByName.mat_card_glow, g, 0.32);
            setNightEmissive(matByName.mat_card_glow, g, 1.45);
        }
        if (matByName.mat_card_plaque_decal) {
            setDayEmissive(matByName.mat_card_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_card_plaque_decal, g, 1.15);
        }
    });

    // ---- 1. Studio Pedestal, Corner Feet & Spec Plaque ----
    const plinth = markNamedPart(makeMesh(
        'card_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh(
        'card_plinth_trim_ring',
        makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.78, 0.012 * S, 2, 2.6),
        matMetal
    );
    plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`card_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'card_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('card_plaque_face', plaqueHousing, matPlaqueDecal, [0.29 * S, 0.068 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Twin cradle risers & center saddle bridge supporting card bottom edge
    const riserGeo = makeRoundedBox(0.088 * S, 0.19 * S, 0.12 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const riser = makeMesh(`card_stand_riser_${sx > 0 ? 'l' : 'r'}`, riserGeo, matMetal);
        riser.position.set(sx * 0.24 * S, L.plinthH + 0.085 * S, 0);
        animGroup.add(riser);
    }
    riserGeo.dispose();

    const cradleBridge = makeMesh(
        'card_stand_bridge',
        makeRoundedBox(0.62 * S, 0.056 * S, L.cardD + 0.052 * S, 0.018 * S, 2, 2.5),
        matPlinth
    );
    cradleBridge.position.set(0, L.plinthH + 0.145 * S, 0);
    animGroup.add(cradleBridge);

    // ---- 2. Hero Embossed Card 3-Layer Sandwich ----
    const cardOuter = markNamedPart(makeMesh(
        'card_chassis_outer',
        makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.064 * S, 3, 2.6),
        matCard
    ));
    cardOuter.position.set(0, L.cardY, 0);
    animGroup.add(cardOuter);

    const cardPerimeterBand = markNamedPart(makeMesh(
        'card_perimeter_band',
        makeRoundedBox(L.cardW + 0.018 * S, L.cardH + 0.018 * S, L.cardD * 0.40, 0.066 * S, 3, 2.6),
        matMetal
    ));
    cardPerimeterBand.position.set(0, L.cardY, 0);
    animGroup.add(cardPerimeterBand);

    const cardFrontRecess = markNamedPart(makeMesh(
        'card_front_recess',
        makeRecessedPanel(L.cardW * 0.88, L.cardH * 0.84, L.recessD, 0.032 * S, L.recessInset, 0.008 * S, { face: '+z' }),
        matCardRecess
    ));
    cardFrontRecess.position.set(0, L.cardY, L.cardD * 0.5 + 0.008 * S);
    animGroup.add(cardFrontRecess);

    mountSurfaceDecal('card_front_ui_decal', cardFrontRecess, matCardFaceDecal, [L.cardW * 0.78, L.cardH * 0.70], {
        face: '+z',
        insideRecess: true,
        recessDepth: L.recessInset,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const cardGlassStrip = makeMesh(
        'card_glass_accent_strip',
        makeRoundedBox(0.30 * S, 0.18 * S, 0.018 * S, 0.008 * S, 2, 2.6),
        matGlass,
        false
    );
    cardGlassStrip.position.set(0.24 * S, L.cardY + 0.12 * S, L.frontFloorZ + 0.016 * S);
    animGroup.add(cardGlassStrip);

    // ---- 3. Front Embossed Relief Details (EMV Chip, Number Blocks, Nameplate, NFC Waves) ----
    const chipX = -0.26 * S;
    const chipY = L.cardY + 0.08 * S;
    const emvChipBase = markNamedPart(makeMesh(
        'card_emv_chip_base',
        makeRoundedBox(0.165 * S, 0.128 * S, 0.030 * S, 0.014 * S, 2, 2.5),
        matChip
    ));
    emvChipBase.position.set(chipX, chipY, L.frontFloorZ + 0.012 * S);
    animGroup.add(emvChipBase);

    const chipPadCenter = makeMesh(
        'card_emv_chip_pad_center',
        makeRoundedBox(0.056 * S, 0.048 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    chipPadCenter.position.set(chipX, chipY, L.frontFloorZ + 0.025 * S);
    animGroup.add(chipPadCenter);

    const chipBarGeo = makeRoundedBox(0.135 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (const [idx, dy] of [-0.034, 0.034].entries()) {
        const bar = makeMesh(`card_emv_chip_bar_${idx + 1}`, chipBarGeo, matMetal);
        bar.position.set(chipX, chipY + dy * S, L.frontFloorZ + 0.024 * S);
        animGroup.add(bar);
    }
    chipBarGeo.dispose();

    const numBlockGeo = makeRoundedBox(0.145 * S, 0.044 * S, 0.028 * S, 0.010 * S, 2, 2.5);
    for (const [idx, nx] of [-0.285, -0.095, 0.095, 0.285].entries()) {
        const numBlock = makeMesh(`card_emboss_num_${idx + 1}`, numBlockGeo, matMetal);
        numBlock.position.set(nx * S, L.cardY - 0.062 * S, L.frontFloorZ + 0.012 * S);
        animGroup.add(numBlock);
    }
    numBlockGeo.dispose();

    const nameBar = makeMesh(
        'card_emboss_name_bar',
        makeRoundedBox(0.35 * S, 0.034 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matMetal
    );
    nameBar.position.set(-0.18 * S, L.cardY - 0.165 * S, L.frontFloorZ + 0.010 * S);
    animGroup.add(nameBar);

    const expBar = makeMesh(
        'card_emboss_exp_bar',
        makeRoundedBox(0.13 * S, 0.034 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matMetal
    );
    expBar.position.set(0.11 * S, L.cardY - 0.165 * S, L.frontFloorZ + 0.010 * S);
    animGroup.add(expBar);

    // Contactless NFC curved arcs on upper-right
    const nfcOriginX = 0.19 * S;
    const nfcOriginY = L.cardY + 0.105 * S;
    for (const [idx, rad] of [0.045, 0.082, 0.118].entries()) {
        const pts = [];
        for (let k = 0; k <= 8; k++) {
            const a = -0.62 + (1.24 * k) / 8;
            pts.push([nfcOriginX + Math.cos(a) * rad * S, nfcOriginY + Math.sin(a) * rad * S, L.frontFloorZ + 0.022 * S]);
        }
        const arcGeo = makeTaperedTube(pts, 0.011 * S, 10, 8, {
            profile: 'strap',
            aspect: 1.25,
            widthHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`card_nfc_arc_${idx + 1}`, arcGeo, matGlow, false));
    }

    // ---- 4. Rear Face Detail (BACK 3/4 Polish) ----
    const cardRearRecess = markNamedPart(makeMesh(
        'card_rear_recess',
        makeRecessedPanel(L.cardW * 0.88, L.cardH * 0.84, L.recessD, 0.032 * S, L.recessInset, 0.008 * S, { face: '-z' }),
        matCardRecess
    ));
    cardRearRecess.position.set(0, L.cardY, -L.cardD * 0.5 - 0.008 * S);
    animGroup.add(cardRearRecess);

    const rearMagstripe = markNamedPart(makeMesh(
        'card_rear_magstripe',
        makeRoundedBox(L.cardW * 0.80, 0.105 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matMagstripe
    ));
    rearMagstripe.position.set(0, L.cardY + 0.145 * S, L.rearFloorZ - 0.010 * S);
    animGroup.add(rearMagstripe);

    const rearSigStrip = makeMesh(
        'card_rear_sig_strip',
        makeRoundedBox(0.54 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    rearSigStrip.position.set(-0.08 * S, L.cardY - 0.02 * S, L.rearFloorZ - 0.010 * S);
    animGroup.add(rearSigStrip);

    mountSurfaceDecal('card_rear_cvv_decal', rearSigStrip, matRearSigDecal, [0.49 * S, 0.068 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearHoloSeal = makeMesh(
        'card_rear_holo_seal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.058 * S, 0.058 * S, 0.024 * S, 8))),
        matChip
    );
    rearHoloSeal.rotation.x = Math.PI * 0.5;
    rearHoloSeal.position.set(0.28 * S, L.cardY - 0.11 * S, L.rearFloorZ - 0.010 * S);
    animGroup.add(rearHoloSeal);

    // ---- 5. Core Emblem Pivot & Optional Security Shield / Corner Hardware ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.29 * S, L.cardY - 0.155 * S, L.frontFloorZ + 0.036 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));

    if (hasSecurityShield) {
        const coreGem = makeMesh(
            'card_core_security_gem',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))),
            matGlow,
            false
        );
        coreGem.scale.set(1.0, 1.15, 0.65);
        corePivot.add(coreGem);

        const coreBezel = makeMesh(
            'card_core_halo_bezel',
            new THREE.TorusGeometry(L.rGem * 1.32, 0.014 * S, 8, 20),
            matChip
        );
        corePivot.add(coreBezel);

        const claspGeo = makeRoundedBox(0.052 * S, 0.11 * S, L.cardD + 0.036 * S, 0.014 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const clasp = makeMesh(`card_side_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matChip);
            clasp.position.set(sx * (L.cardW * 0.5 + 0.014 * S), L.cardY, 0);
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    } else {
        const flatMedallion = makeMesh(
            'card_core_medallion',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.022 * S, 8))),
            matChip
        );
        flatMedallion.rotation.x = Math.PI * 0.5;
        corePivot.add(flatMedallion);
    }

    // ---- 6. Optional Orbital NFC Security Ring ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cardY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.38, 0, 0.22] });
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 10, 32);
        ringOffset.add(makeMesh('card_orbit_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const beadGeo = new THREE.OctahedronGeometry(L.rBead, 0);
        for (const [idx, sx] of [-1, 1].entries()) {
            const bead = makeMesh(`card_orbit_node_${idx + 1}`, bakeConvexEdgeHighlight(makeFaceted(beadGeo.clone())), matGlow, false);
            bead.position.set(sx * L.rOrbit, 0, 0);
            ringOffset.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.cardY + L.cardH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_embossed_card_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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