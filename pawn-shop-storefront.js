// Asset: pawn_shop_storefront | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Vinyl-chibi 2-story vintage pawn shop storefront with recessed display bay, iron security grille, striped awning & iconic 3-orb pawnbroker sign.

export const meta = {
    id: 'pawn_shop_storefront',
    name: 'Pawn Shop Storefront',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'pawn_shop', 'storefront', 'shop', 'vintage', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brick_brass', options: ['brick_brass', 'slate_emerald', 'cream_burgundy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasAwningAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Brick Pawn Shop',
            values: { colorway: 'brick_brass', accentColor: '', footprintWidth: 4.6, floors: 2, hasAwningAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Corner Exchange',
            values: { colorway: 'cream_burgundy', accentColor: '', footprintWidth: 4.0, floors: 1, hasAwningAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Emerald Loanhouse',
            values: { colorway: 'slate_emerald', accentColor: '', footprintWidth: 5.2, floors: 2, hasAwningAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Late Night Neon Pawn',
            values: { colorway: 'brick_brass', accentColor: '#FF9E2C', footprintWidth: 4.6, floors: 2, hasAwningAndSign: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Single-Story Shop',
            values: { colorway: 'cream_burgundy', accentColor: '#FFBE42', footprintWidth: 4.9, floors: 1, hasAwningAndSign: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['vintage_street_lamp', 'antique_cash_register', 'golden_pocket_watch_display', 'cobblestone_shop_sidewalk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brick_brass', 'slate_emerald', 'cream_burgundy'], 'brick_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasAwningAndSign = options.hasAwningAndSign !== undefined ? Boolean(options.hasAwningAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasAwningAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brick_brass: {
            wall: '#A45342', stone: '#767D87', timber: '#2A4A3E', roof: '#3B4859',
            awning: '#275947', awningStripe: '#F4EAD6', brass: '#D9A648', velvet: '#6B2434', glow: '#FF9E2C'
        },
        slate_emerald: {
            wall: '#5A6473', stone: '#454C57', timber: '#22453B', roof: '#2D3A4A',
            awning: '#2E6F52', awningStripe: '#EFE7D4', brass: '#E2B455', velvet: '#244A40', glow: '#FFBE42'
        },
        cream_burgundy: {
            wall: '#E8DCC6', stone: '#848078', timber: '#5B2B33', roof: '#4A3942',
            awning: '#8C2F3E', awningStripe: '#FAF2E1', brass: '#D4A24C', velvet: '#4A2535', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brick_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallH1 = 2.42 * S;
    const wallH2 = floors >= 2 ? 1.88 * S : 0;
    const totalWallH = wallH1 + wallH2;
    const wallW = footprintWidth * S;
    const wallD = 3.5 * S;

    const L = strictLayout({
        S,
        floors,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.24 * S,
        plinthD: 4.85 * S,
        wallW,
        wallD,
        wallH1,
        wallH2,
        totalWallH,
        wallBaseY: 0.22 * S,
        roofBaseY: 0.22 * S + totalWallH - 0.05 * S,
        roofW: (footprintWidth + 0.72) * S,
        roofD: 4.22 * S,
        pitchH: 1.55 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.06, roleProfile.roofSag || 0.08) * S,
        doorX: -wallW * 0.27,
        bayX: wallW * 0.17,
        bayW: Math.min(wallW * 0.50, 2.22 * S),
        bayH: 1.50 * S,
        rOrb: 0.115 * S,
        rBulb: 0.085 * S,
        rPipe: 0.052 * S
    });

    const matWall = makeMat('mat_pawn_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_pawn_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02
    });
    const matTimber = makeMat('mat_pawn_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03
    });
    const matRoof = makeMat('mat_pawn_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matAwning = makeMat('mat_pawn_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAwningStripe = makeMat('mat_pawn_awning_stripe', 'secondary_trim', {
        color: pal.awningStripe, roughness: 0.78, metalness: 0.02
    });
    const matIron = makeMat('mat_pawn_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pawn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_pawn_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02
    });
    const matGrass = makeMat('mat_pawn_foliage', 'primary_surface', {
        color: '#4E9A46', roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_pawn_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pawn_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMarqueeDecal = makeCanvasDecal('mat_pawn_marquee_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2A26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = '#F4EAD6';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);

        for (const [cx, cy] of [[78, h * 0.42], [62, h * 0.62], [94, h * 0.62], [w - 78, h * 0.42], [w - 94, h * 0.62], [w - 62, h * 0.62]]) {
            ctx2d.fillStyle = pal.brass;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
            ctx2d.fill();
        }

        ctx2d.fillStyle = '#FFF5DC';
        ctx2d.font = 'bold 72px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAWN SHOP', w * 0.5, h * 0.44, w - 230);

        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('LOANS  •  GOLD  •  ANTIQUES', w * 0.5, h * 0.77, w - 220);
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matHangSignDecal = makeCanvasDecal('mat_pawn_hang_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 78px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAWN', w * 0.5, h * 0.38, w - 76);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('EST. 1894', w * 0.5, h * 0.74, w - 80);
    }, {
        width: 256, height: 192, roughness: 0.38, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brick_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pawn_wall) matByName.mat_pawn_wall.color.set(p.wall);
        if (matByName.mat_pawn_stone) matByName.mat_pawn_stone.color.set(p.stone);
        if (matByName.mat_pawn_timber) matByName.mat_pawn_timber.color.set(p.timber);
        if (matByName.mat_pawn_roof) matByName.mat_pawn_roof.color.set(p.roof);
        if (matByName.mat_pawn_awning) matByName.mat_pawn_awning.color.set(p.awning);
        if (matByName.mat_pawn_awning_stripe) matByName.mat_pawn_awning_stripe.color.set(p.awningStripe);
        if (matByName.mat_pawn_brass) matByName.mat_pawn_brass.color.set(p.brass);
        if (matByName.mat_pawn_velvet) matByName.mat_pawn_velvet.color.set(p.velvet);
        if (matByName.mat_pawn_window_glow) {
            matByName.mat_pawn_window_glow.color.set(g);
            setDayEmissive(matByName.mat_pawn_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_pawn_window_glow, g, 1.45);
        }
        if (matByName.mat_pawn_marquee_decal) {
            setDayEmissive(matByName.mat_pawn_marquee_decal, g, 0.12);
            setNightEmissive(matByName.mat_pawn_marquee_decal, g, 0.95);
        }
        if (matByName.mat_pawn_hang_decal) {
            setDayEmissive(matByName.mat_pawn_hang_decal, g, 0.08);
            setNightEmissive(matByName.mat_pawn_hang_decal, g, 0.85);
        }
    });

    // ---- 1. Sidewalk Plinth & Entry Step ----
    const plinth = markNamedPart(makeMesh('pawn_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbStep = makeMesh('pawn_curb_step', makeRoundedBox(1.24 * S, 0.12 * S, 0.52 * S, 0.025 * S, 2, 2.5), matStone);
    curbStep.position.set(L.doorX, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.30 * S);
    animGroup.add(curbStep);

    // ---- 2. Ground Floor Masonry & Timber Framing ----
    const wallGround = markNamedPart(makeMesh('pawn_ground_walls', makeRoundedBox(L.wallW, L.wallH1, L.wallD, 0.06 * S, 2, 2.45, 0.96), matWall));
    wallGround.position.set(0, L.wallBaseY + L.wallH1 * 0.5, 0);
    animGroup.add(wallGround);

    const stoneDado = makeMesh('pawn_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.44 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, L.wallBaseY + 0.22 * S, 0);
    animGroup.add(stoneDado);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH1 + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pawn_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
            pil.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH1 * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const fasciaY = L.wallBaseY + L.wallH1 - 0.04 * S;
    const fasciaCornice = markNamedPart(makeMesh('pawn_fascia_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.22 * S, 0.24 * S, L.wallD + 0.22 * S, 0.04 * S, 2, 2.5)), matTimber));
    fasciaCornice.position.set(0, fasciaY, 0);
    animGroup.add(fasciaCornice);

    const marqueeW = L.wallW * 0.84;
    const marqueeH = 0.56 * S;
    const marqueeBoard = markNamedPart(makeMesh('pawn_marquee_board', bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.14 * S, 0.025 * S, 2, 2.5)), matTimber));
    marqueeBoard.position.set(0, fasciaY - 0.14 * S, L.wallD * 0.5 + 0.12 * S);
    animGroup.add(marqueeBoard);

    mountSurfaceDecal('pawn_marquee_sign', marqueeBoard, matMarqueeDecal, [marqueeW * 0.92, marqueeH * 0.84], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 3. Recessed Entry Alcove, Door & Porch Lantern ----
    const zFrontAtDoor = L.wallD * 0.5 * (1 - 0.04 * (0.86 / 2.42));
    const entryAlcove = markNamedPart(makeMesh('pawn_entry_alcove', makeRecessedPanel(1.06 * S, 1.84 * S, 0.30 * S, 0.11 * S, 0.20 * S, 0.02 * S), matTimber));
    entryAlcove.position.set(L.doorX, L.wallBaseY + 0.92 * S, zFrontAtDoor + 0.07 * S);
    animGroup.add(entryAlcove);

    const doorPanel = makeMesh('pawn_front_door', makeRoundedBox(0.80 * S, 1.62 * S, 0.08 * S, 0.015 * S, 1, 2.5), matTimber);
    doorPanel.position.set(L.doorX, L.wallBaseY + 0.90 * S, zFrontAtDoor + 0.06 * S);
    const doorGlass = makeMesh('pawn_door_glass', makeRoundedBox(0.52 * S, 0.66 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false);
    doorGlass.position.set(L.doorX, L.wallBaseY + 1.24 * S, zFrontAtDoor + 0.10 * S);
    const doorHandle = makeMesh('pawn_door_handle', makeRoundedBox(0.05 * S, 0.18 * S, 0.07 * S, 0.015 * S, 1, 2.5), matBrass);
    doorHandle.position.set(L.doorX + 0.28 * S, L.wallBaseY + 0.82 * S, zFrontAtDoor + 0.12 * S);
    animGroup.add(doorPanel, doorGlass, doorHandle);

    const lanternY = L.wallBaseY + 1.94 * S;
    const lanternZ = zFrontAtDoor + 0.30 * S;
    makeStrutBetween('pawn_porch_lantern_arm', [L.doorX, lanternY + 0.10 * S, zFrontAtDoor], [L.doorX, lanternY + 0.10 * S, lanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    const lanternCap = makeMesh('pawn_porch_lantern_cap', makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.025 * S, 1, 2.5), matIron);
    lanternCap.position.set(L.doorX, lanternY + 0.05 * S, lanternZ);
    const lanternBulb = makeMesh('pawn_porch_lantern_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
    lanternBulb.position.set(L.doorX, lanternY - 0.06 * S, lanternZ);
    animGroup.add(lanternCap, lanternBulb);

    // ---- 4. Hero Recessed Display Bay Window, Curios & Security Grille ----
    const bayY = L.wallBaseY + 1.12 * S;
    const zFrontAtBay = L.wallD * 0.5 * (1 - 0.04 * (1.12 / 2.42));
    const displayBay = markNamedPart(makeMesh('pawn_display_bay', makeRecessedPanel(L.bayW, L.bayH, 0.32 * S, 0.11 * S, 0.22 * S, 0.02 * S), matTimber));
    displayBay.position.set(L.bayX, bayY, zFrontAtBay + 0.08 * S);
    animGroup.add(displayBay);

    const displaySill = makeMesh('pawn_display_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.16 * S, 0.11 * S, 0.42 * S, 0.025 * S, 2, 2.5)), matStone);
    displaySill.position.set(L.bayX, bayY - L.bayH * 0.5 - 0.04 * S, zFrontAtBay + 0.12 * S);
    animGroup.add(displaySill);

    const displayBackdrop = makeMesh('pawn_display_backdrop', makeRoundedBox(L.bayW - 0.24 * S, L.bayH - 0.24 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false);
    displayBackdrop.position.set(L.bayX, bayY, zFrontAtBay + 0.04 * S);
    const displayPlinth = makeMesh('pawn_display_plinth', makeRoundedBox(L.bayW - 0.30 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matVelvet);
    displayPlinth.position.set(L.bayX, bayY - L.bayH * 0.5 + 0.18 * S, zFrontAtBay + 0.12 * S);
    animGroup.add(displayBackdrop, displayPlinth);

    const vaseGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.06 * S, 0.06 * S], [0.11 * S, 0.22 * S],
        [0.06 * S, 0.34 * S], [0.08 * S, 0.40 * S], [0, 0.40 * S]
    ], 12);
    const displayVase = makeMesh('pawn_display_vase', vaseGeo, matBrass);
    displayVase.position.set(L.bayX - L.bayW * 0.22, bayY - L.bayH * 0.5 + 0.25 * S, zFrontAtBay + 0.12 * S);
    vaseGeo.dispose();

    const displayClock = makeMesh('pawn_display_clock', makeRoundedBox(0.26 * S, 0.32 * S, 0.11 * S, 0.03 * S, 1, 2.5), matTimber);
    displayClock.position.set(L.bayX + L.bayW * 0.20, bayY - L.bayH * 0.5 + 0.40 * S, zFrontAtBay + 0.12 * S);
    const clockDial = makeMesh('pawn_display_clock_dial', new THREE.CylinderGeometry(0.085 * S, 0.085 * S, 0.03 * S, 12), matBrass);
    clockDial.rotation.x = Math.PI * 0.5;
    clockDial.position.set(L.bayX + L.bayW * 0.20, bayY - L.bayH * 0.5 + 0.44 * S, zFrontAtBay + 0.175 * S);
    animGroup.add(displayVase, displayClock, clockDial);

    const displayGlass = makeMesh('pawn_display_glass', makeRoundedBox(L.bayW - 0.22 * S, L.bayH - 0.22 * S, 0.025 * S, 0.005 * S, 1, 2.6), matGlass, false);
    displayGlass.position.set(L.bayX, bayY, zFrontAtBay + 0.205 * S);
    animGroup.add(displayGlass);

    const barTopY = bayY + L.bayH * 0.5 - 0.08 * S;
    const barBotY = bayY - L.bayH * 0.5 + 0.08 * S;
    const barZ = zFrontAtBay + 0.235 * S;
    const barCount = 4;
    for (let bi = 0; bi < barCount; bi++) {
        const t = (bi + 1) / (barCount + 1);
        const bx = L.bayX + (t - 0.5) * (L.bayW - 0.26 * S);
        makeStrutBetween(`pawn_security_bar_${bi + 1}`, [bx, barBotY, barZ], [bx, barTopY, barZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    makeStrutBetween(
        'pawn_security_crossbar',
        [L.bayX - L.bayW * 0.5 + 0.08 * S, bayY + 0.04 * S, barZ + 0.020 * S],
        [L.bayX + L.bayW * 0.5 - 0.08 * S, bayY + 0.04 * S, barZ + 0.020 * S],
        0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S }
    );

    // ---- 5. Optional Second Floor & Heritage Medallion ----
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.92 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    if (floors >= 2) {
        const upperBaseY = L.wallBaseY + L.wallH1;
        const upperW = L.wallW * 0.96;
        const upperD = L.wallD * 0.96;
        const wallUpper = markNamedPart(makeMesh('pawn_upper_walls', makeRoundedBox(upperW, L.wallH2, upperD, 0.06 * S, 2, 2.45, 0.95), matWall));
        wallUpper.position.set(0, upperBaseY + L.wallH2 * 0.5, 0);
        animGroup.add(wallUpper);

        const upperCornice = makeMesh('pawn_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(upperW + 0.18 * S, 0.18 * S, upperD + 0.18 * S, 0.035 * S, 2, 2.5)), matStone);
        upperCornice.position.set(0, upperBaseY + L.wallH2 - 0.08 * S, 0);
        animGroup.add(upperCornice);

        const uWinY = upperBaseY + L.wallH2 * 0.52;
        const uTaper = 1 - 0.05 * 0.52;
        const uWinZ = upperD * 0.5 * uTaper + 0.03 * S;
        const uSlope = Math.atan2(upperD * 0.5 * 0.05, L.wallH2);

        for (const [ui, ux] of [[1, -upperW * 0.27], [2, upperW * 0.27]]) {
            const wf = makeMesh(`pawn_upper_win_frame_${ui}`, winFrameGeo, matTimber);
            wf.position.set(ux, uWinY, uWinZ);
            wf.rotateX(-uSlope);
            const wg = makeMesh(`pawn_upper_win_glass_${ui}`, winGlassGeo, matGlow, false);
            wg.position.set(ux, uWinY, uWinZ + 0.02 * S);
            wg.rotateX(-uSlope);
            const ws = makeMesh(`pawn_upper_win_sill_${ui}`, winSillGeo, matStone);
            ws.position.set(ux, uWinY - 0.46 * S, uWinZ + 0.04 * S);
            animGroup.add(wf, wg, ws);
        }

        const rWf = makeMesh('pawn_upper_rear_win_frame', winFrameGeo, matTimber);
        rWf.position.set(0, uWinY, -uWinZ);
        rWf.rotation.y = Math.PI;
        rWf.rotateX(-uSlope);
        const rWg = makeMesh('pawn_upper_rear_win_glass', winGlassGeo, matGlow, false);
        rWg.position.set(0, uWinY, -(uWinZ + 0.02 * S));
        rWg.rotation.y = Math.PI;
        rWg.rotateX(-uSlope);
        const rWs = makeMesh('pawn_upper_rear_win_sill', winSillGeo, matStone);
        rWs.position.set(0, uWinY - 0.46 * S, -(uWinZ + 0.04 * S));
        rWs.rotation.y = Math.PI;
        animGroup.add(rWf, rWg, rWs);

        const crestMat = makeCanvasDecal('mat_pawn_crest_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.awning
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
        mountSurfaceDecal('pawn_upper_crest', wallUpper, crestMat, [0.56 * S, 0.56 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.014 * S, parent: animGroup
        });
    }

    // ---- 6. Side Windows, Rear Service Door & Alley Details (Back-3/4 Polish) ----
    const sideWinY = L.wallBaseY + 1.38 * S;
    const sideTaper = 1 - 0.04 * (1.38 / 2.42);
    const sideX = L.wallW * 0.5 * sideTaper + 0.03 * S;
    const sideSlope = Math.atan2(L.wallW * 0.5 * 0.04, L.wallH1);

    for (const [si, sgn, ry] of [['l', 1, Math.PI * 0.5], ['r', -1, -Math.PI * 0.5]]) {
        const wf = makeMesh(`pawn_side_win_frame_${si}`, winFrameGeo, matTimber);
        wf.position.set(sgn * sideX, sideWinY, -0.15 * S);
        wf.rotation.y = ry;
        wf.rotateX(-sideSlope);
        const wg = makeMesh(`pawn_side_win_glass_${si}`, winGlassGeo, matGlow, false);
        wg.position.set(sgn * (sideX + 0.02 * S), sideWinY, -0.15 * S);
        wg.rotation.y = ry;
        wg.rotateX(-sideSlope);
        const ws = makeMesh(`pawn_side_win_sill_${si}`, winSillGeo, matStone);
        ws.position.set(sgn * (sideX + 0.04 * S), sideWinY - 0.46 * S, -0.15 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    const rearDoor = makeMesh('pawn_rear_door', makeRecessedPanel(0.92 * S, 1.70 * S, 0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber);
    rearDoor.position.set(0.45 * S, L.wallBaseY + 0.85 * S, -(L.wallD * 0.5 + 0.04 * S));
    rearDoor.rotation.y = Math.PI;
    const rearLamp = makeMesh('pawn_rear_lamp', new THREE.SphereGeometry(L.rBulb * 0.85, 8, 6), matGlow, false);
    rearLamp.position.set(0.45 * S, L.wallBaseY + 1.86 * S, -(L.wallD * 0.5 + 0.08 * S));
    animGroup.add(rearDoor, rearLamp);

    const pipeX = -(L.wallW * 0.5 + 0.08 * S);
    const pipeZ = -(L.wallD * 0.36);
    makeStrutBetween('pawn_drainpipe', [pipeX, L.plinthH, pipeZ], [pipeX, L.roofBaseY + 0.04 * S, pipeZ], L.rPipe, matIron, { parent: animGroup, embed: 0.02 * S });

    const crateBox = makeMesh('pawn_rear_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.52 * S, 0.54 * S, 0.03 * S, 1, 2.5)), matTimber);
    placeOnPlinth(crateBox, plinth, { xRatio: -0.62, zRatio: -0.84, margin: 0.14 * S, embed: 0.015 * S });
    animGroup.add(crateBox);

    const planterBox = makeMesh('pawn_planter_box', makeRoundedBox(0.62 * S, 0.36 * S, 0.44 * S, 0.03 * S, 1, 2.5), matStone);
    placeOnPlinth(planterBox, plinth, { xRatio: 0.84, zRatio: 0.84, margin: 0.12 * S, embed: 0.015 * S });
    const shrub = makeMesh('pawn_planter_shrub', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.88, scaleZ: 1.05 }), matGrass);
    shrub.position.set(planterBox.position.x, planterBox.position.y + 0.24 * S, planterBox.position.z);
    animGroup.add(planterBox, shrub);

    // ---- 7. Flared Roof, Gables, Asymmetric Chimney & Roof Vent ----
    const roofMesh = markNamedPart(makeMesh('pawn_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('pawn_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matIron);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const topWallW = floors >= 2 ? L.wallW * 0.96 : L.wallW;
    const topWallD = floors >= 2 ? L.wallD * 0.96 : L.wallD;
    const gHalfD = topWallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(topWallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`pawn_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gable.position.set(sgn * (topWallW * 0.44), L.roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const chimX = -L.wallW * 0.30;
    const chimZ = -L.wallD * 0.22;
    const chimH = L.pitchH + 0.72 * S;
    const chimney = markNamedPart(makeMesh('pawn_chimney', makeRoundedBox(0.60 * S, chimH, 0.60 * S, 0.04 * S, 2, 2.5, 0.90), matWall));
    chimney.position.set(chimX, L.roofBaseY + chimH * 0.5 - 0.12 * S, chimZ);
    const chimCap = makeMesh('pawn_chimney_cap', makeRoundedBox(0.76 * S, 0.15 * S, 0.76 * S, 0.035 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, L.roofBaseY + chimH - 0.08 * S, chimZ);
    animGroup.add(chimney, chimCap);

    const ventX = L.wallW * 0.26;
    const ventZ = -L.wallD * 0.20;
    const ventY = L.roofBaseY + evalFlaredRoofY(ventX, ventZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    const roofVent = makeMesh('pawn_roof_vent', makeRoundedBox(0.46 * S, 0.38 * S, 0.46 * S, 0.04 * S, 2, 2.5), matIron);
    roofVent.position.set(ventX, ventY + 0.12 * S, ventZ);
    const ventCap = makeMesh('pawn_roof_vent_cap', makeRoundedBox(0.56 * S, 0.10 * S, 0.56 * S, 0.03 * S, 1, 2.5), matBrass);
    ventCap.position.set(ventX, ventY + 0.34 * S, ventZ);
    animGroup.add(roofVent, ventCap);

    // ---- 8. Optional Striped Awning & Iconic 3-Orb Pawnbroker Sign ----
    if (hasAwningAndSign) {
        const awningW = L.bayW + 0.24 * S;
        const awningD = 0.86 * S;
        const awningY = bayY + L.bayH * 0.5 + 0.16 * S;
        const awningZ = L.wallD * 0.5 + 0.38 * S;
        const awningTilt = 0.32;

        const awningGroup = new THREE.Group();
        awningGroup.name = 'pawn_awning_assembly';
        awningGroup.position.set(L.bayX, awningY, awningZ);
        awningGroup.rotation.x = awningTilt;

        const awningMain = markNamedPart(makeMesh('pawn_awning_main', makeRoundedBox(awningW, 0.10 * S, awningD, 0.03 * S, 2, 2.45), matAwning));
        awningGroup.add(awningMain);

        const stripeGeo = makeRoundedBox(0.22 * S, 0.03 * S, awningD - 0.04 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-0.32, 0, 0.32]) {
            const stripe = makeMesh(`pawn_awning_stripe_${sx < 0 ? 'r' : sx > 0 ? 'l' : 'c'}`, stripeGeo, matAwningStripe);
            stripe.position.set(sx * awningW, 0.056 * S, 0);
            awningGroup.add(stripe);
        }
        stripeGeo.dispose();

        const valance = makeMesh('pawn_awning_valance', makeRoundedBox(awningW + 0.02 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.5), matAwning);
        valance.position.set(0, -0.09 * S, awningD * 0.5 - 0.02 * S);
        awningGroup.add(valance);
        animGroup.add(awningGroup);

        for (const sgn of [-1, 1]) {
            const sx = L.bayX + sgn * (awningW * 0.44);
            makeStrutBetween(`pawn_awning_brace_${sgn > 0 ? 'l' : 'r'}`, [sx, awningY - 0.40 * S, L.wallD * 0.5], [sx, awningY - 0.08 * S, awningZ + 0.28 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        // Iconic 3-Golden-Orbs Pawnbroker Bracket & Hanging Sign on Front-Left Corner
        const signX = -(L.wallW * 0.5 - 0.04 * S);
        const signY = fasciaY - 0.24 * S;
        const signZ = L.wallD * 0.5 + 0.02 * S;
        const armTipZ = signZ + 0.92 * S;

        makeStrutBetween('pawn_sign_bracket', [signX, signY, signZ - 0.04 * S], [signX, signY, armTipZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('pawn_sign_brace', [signX, signY - 0.44 * S, signZ - 0.02 * S], [signX, signY, signZ + 0.52 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const signBoard = markNamedPart(makeMesh('pawn_hanging_sign_board', makeRoundedBox(0.10 * S, 0.44 * S, 0.62 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signY - 0.44 * S, signZ + 0.48 * S);
        animGroup.add(signBoard);

        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`pawn_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signY, signZ + 0.48 * S + dz], [signX, signY - 0.22 * S, signZ + 0.48 * S + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        mountSurfaceDecal('pawn_hang_decal_l', signBoard, matHangSignDecal, [0.54 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('pawn_hang_decal_r', signBoard, matHangSignDecal, [0.54 * S, 0.36 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });

        // Three iconic golden pawnbroker spheres hanging from the outer bracket tip
        const orbGeo = new THREE.SphereGeometry(L.rOrb, 14, 10);
        const orbClusterZ = armTipZ - 0.04 * S;
        const orbTopY = signY - 0.26 * S;
        const orbBotY = signY - 0.46 * S;
        const orbPositions = [
            ['top_f', orbClusterZ + 0.12 * S, orbTopY],
            ['top_b', orbClusterZ - 0.12 * S, orbTopY],
            ['bot', orbClusterZ, orbBotY]
        ];
        makeStrutBetween('pawn_orbs_stem', [signX, signY, orbClusterZ], [signX, orbBotY, orbClusterZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('pawn_orbs_yoke', [signX, orbTopY, orbClusterZ - 0.12 * S], [signX, orbTopY, orbClusterZ + 0.12 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        for (const [tag, oz, oy] of orbPositions) {
            const orb = markNamedPart(makeMesh(`pawn_gold_orb_${tag}`, orbGeo, matBrass));
            orb.position.set(signX, oy, oz);
            animGroup.add(orb);
        }
        orbGeo.dispose();
    }

    // ---- 9. Standard Sockets & Analytical Collider ----
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.bayX, bayY - L.bayH * 0.5 + 0.02 * S, zFrontAtBay + 0.24 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_pawn_shop_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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