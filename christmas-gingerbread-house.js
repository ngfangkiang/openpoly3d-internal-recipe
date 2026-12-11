// Asset: christmas_gingerbread_house | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Holiday Diorama: Tapered Spiced-Biscuit Walls, Flared Frosted Roof, Gumdrop Ridge, Candy Cane Arch & Glowing Amber Windows
export const meta = {
    id: 'christmas_gingerbread_house',
    name: 'Christmas Gingerbread House',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['christmas', 'gingerbread', 'house', 'holiday', 'candy', 'fairytale', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_spiced', options: ['classic_spiced', 'frosted_berry', 'mint_choco'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasChimneyAndCanes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Spiced Cottage', values: { colorway: 'classic_spiced', accentColor: '', footprintWidth: 4.2, hasChimneyAndCanes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Sugar Hut', values: { colorway: 'classic_spiced', accentColor: '', footprintWidth: 3.6, hasChimneyAndCanes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Berry Bakery', values: { colorway: 'frosted_berry', accentColor: '', footprintWidth: 4.8, hasChimneyAndCanes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Christmas Eve Glow', values: { colorway: 'mint_choco', accentColor: '#FFAA33', footprintWidth: 4.2, hasChimneyAndCanes: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Frosted Chalet', values: { colorway: 'frosted_berry', accentColor: '#FF6B8A', footprintWidth: 4.5, hasChimneyAndCanes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['peppermint_candy_lamppost', 'frosted_gingerbread_man', 'holiday_gift_sleigh', 'sugar_pine_christmas_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_spiced', 'frosted_berry', 'mint_choco'], 'classic_spiced');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasChimneyAndCanes = options.hasChimneyAndCanes !== undefined ? Boolean(options.hasChimneyAndCanes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasChimneyAndCanes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_spiced: {
            biscuit: '#A96B3A', roofWafer: '#7B4622', icing: '#FFF8EE',
            candyA: '#D93848', candyB: '#2E9A58', gold: '#E6A93B',
            snow: '#EEF5FB', glow: '#FF9E2C'
        },
        frosted_berry: {
            biscuit: '#B57449', roofWafer: '#8C3B54', icing: '#FFF5F8',
            candyA: '#E84A7F', candyB: '#44B588', gold: '#F0BC52',
            snow: '#F2F0FA', glow: '#FFB057'
        },
        mint_choco: {
            biscuit: '#7C4F32', roofWafer: '#543320', icing: '#F2FFF9',
            candyA: '#36B38B', candyB: '#D93E4E', gold: '#E8B64A',
            snow: '#EBF7F5', glow: '#FFAA33'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_spiced;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.93;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: 0.24 * S,
        plinthD: 4.85 * S,
        trayH: 0.08 * S,
        wallW: footprintWidth * S,
        wallH: 2.48 * S,
        wallD: 3.32 * S,
        wallTaper,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.18 * S,
        pitchH: 1.92 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        doorX: -0.34 * S,
        doorW: 1.06 * S,
        doorH: 1.68 * S
    });

    const matBiscuit = makeMat('mat_gb_biscuit', 'primary_surface', {
        color: pal.biscuit, roughness: 0.88, metalness: 0.02, aoMode: 'warm', microKind: 'cork', weathering: 'none'
    });
    const matRoofWafer = makeMat('mat_gb_roof_wafer', 'wood_natural', {
        color: pal.roofWafer, roughness: 0.74, metalness: 0.03, aoMode: 'warm', microKind: 'roof_tiles', weathering: 'none'
    });
    const matIcing = makeMat('mat_gb_icing', 'secondary_trim', {
        color: pal.icing, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matSnow = makeMat('mat_gb_snow', 'stone_mineral', {
        color: pal.snow, roughness: 0.86, metalness: 0.02, aoMode: 'cool'
    });
    const matCandyA = makeMat('mat_gb_candy_a', 'cloth_accent', {
        color: pal.candyA, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matCandyB = makeMat('mat_gb_candy_b', 'cloth_accent', {
        color: pal.candyB, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matCandyGold = makeMat('mat_gb_candy_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_gb_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_spiced;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gb_biscuit) matByName.mat_gb_biscuit.color.set(p.biscuit);
        if (matByName.mat_gb_roof_wafer) matByName.mat_gb_roof_wafer.color.set(p.roofWafer);
        if (matByName.mat_gb_icing) matByName.mat_gb_icing.color.set(p.icing);
        if (matByName.mat_gb_snow) matByName.mat_gb_snow.color.set(p.snow);
        if (matByName.mat_gb_candy_a) matByName.mat_gb_candy_a.color.set(p.candyA);
        if (matByName.mat_gb_candy_b) matByName.mat_gb_candy_b.color.set(p.candyB);
        if (matByName.mat_gb_candy_gold) matByName.mat_gb_candy_gold.color.set(p.gold);
        if (matByName.mat_gb_window_glow) {
            matByName.mat_gb_window_glow.color.set(g);
            setDayEmissive(matByName.mat_gb_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_gb_window_glow, g, 1.45);
        }
    });

    // 1. Plinth Tray & Powdered-Sugar Snow Base
    const trayMesh = makeMesh('gingerbread_base_tray', makeRoundedBox(L.plinthW + 0.14 * S, L.trayH, L.plinthD + 0.14 * S, 0.035 * S, 2, 2.45), matRoofWafer);
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);

    const plinth = markNamedPart(makeMesh('gingerbread_snow_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35), matSnow));
    plinth.position.set(0, L.trayH + L.plinthH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = L.trayH + L.plinthH - 0.015 * S;

    // 2. Primary Tapered Gingerbread Walls & Piped Icing Dado
    const wallBaseY = plinthTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('gingerbread_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.42, L.wallTaper), matBiscuit));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const icingDado = makeMesh('gingerbread_icing_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.34 * S, L.wallD + 0.12 * S, 0.08 * S, 2, 2.35), matIcing);
    icingDado.position.set(0, wallBaseY + 0.16 * S, 0);
    animGroup.add(icingDado);

    // Corner piped-icing pilasters + chunky gumdrop caps
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.02 * S, 0.24 * S, 0.06 * S, 2, 2.35));
    const gumdropGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.14 * S, 0.06 * S], [0.11 * S, 0.15 * S], [0.05 * S, 0.21 * S], [0, 0.23 * S]
    ], 12);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`corner_icing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matIcing);
            p.position.set(sx * (L.wallW * 0.47), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.47));
            p.rotation.z = sx * slopeX;
            p.rotation.x = -sz * slopeZ;
            animGroup.add(p);

            const capGum = makeMesh(`corner_gumdrop_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gumdropGeo, (sx * sz > 0) ? matCandyA : matCandyB);
            capGum.position.set(sx * (L.wallW * 0.48), wallBaseY + 0.29 * S, sz * (L.wallD * 0.48));
            animGroup.add(capGum);
        }
    }
    postGeo.dispose();

    // 3. Flared Gingerbread Roof + Thick Royal-Icing Snow Cap + Ridge Gumdrops
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('gingerbread_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoofWafer));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const snowRoofMesh = markNamedPart(makeMesh('gingerbread_roof_frosting', makeFlaredRoof(L.roofW - 0.08 * S, L.pitchH, L.roofD - 0.08 * S, 0.13 * S, L.roofSag, { ridgeAxis: 'x' }), matIcing));
    snowRoofMesh.position.set(0, roofBaseY + 0.10 * S, 0);
    animGroup.add(snowRoofMesh);

    const ridgeIcing = makeMesh('gingerbread_ridge_icing', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.24 * S, 0.26 * S, 0.09 * S, 2, 2.3)), matIcing);
    ridgeIcing.position.set(0, roofBaseY + L.pitchH + 0.16 * S, 0);
    animGroup.add(ridgeIcing);

    const ridgeCount = 5;
    for (let i = 0; i < ridgeCount; i++) {
        const u = (i / (ridgeCount - 1)) - 0.5;
        const gumMat = i % 3 === 0 ? matCandyA : (i % 3 === 1 ? matCandyB : matCandyGold);
        const rg = makeMesh(`ridge_gumdrop_${i + 1}`, gumdropGeo, gumMat);
        rg.position.set(u * (L.roofW - 0.65 * S), roofBaseY + L.pitchH + 0.25 * S, 0);
        animGroup.add(rg);
    }

    // Scalloped icing eave drips along BOTH front (+Z) and back (-Z) eaves
    const dripGeo = makeLatheProfile([
        [0, 0], [0.05 * S, 0.03 * S], [0.10 * S, 0.14 * S], [0.12 * S, 0.22 * S], [0, 0.24 * S]
    ], 10);
    const eaveDripCount = 6;
    for (const sz of [-1, 1]) {
        for (let i = 0; i < eaveDripCount; i++) {
            const u = (i / (eaveDripCount - 1)) - 0.5;
            const dx = u * (L.roofW - 0.55 * S);
            const dz = sz * (L.roofD * 0.48);
            const ey = evalFlaredRoofY(dx, dz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            const drip = makeMesh(`eave_icing_${sz > 0 ? 'f' : 'b'}_${i + 1}`, dripGeo, matIcing);
            drip.position.set(dx, roofBaseY + ey - 0.15 * S, dz);
            animGroup.add(drip);
        }
    }
    dripGeo.dispose();

    // 4. Left & Right Gingerbread Gables + Attic Peppermint Rose Windows
    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const roseRingGeo = makeLatheProfile([
        [0.24 * S, -0.06 * S], [0.34 * S, -0.06 * S], [0.36 * S, 0], [0.34 * S, 0.06 * S], [0.24 * S, 0.06 * S], [0.24 * S, -0.06 * S]
    ], 14);
    const roseGlassGeo = makeLatheProfile([[0, -0.03 * S], [0.25 * S, -0.03 * S], [0.25 * S, 0.03 * S], [0, 0.03 * S]], 14);
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`gingerbread_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBiscuit);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);

        const roseX = sgn * (L.wallW * 0.44 + 0.11 * S);
        const roseY = roofBaseY + L.pitchH * 0.42;
        const ring = makeMesh(`gable_rose_ring_${sgn > 0 ? 'l' : 'r'}`, roseRingGeo, matIcing);
        ring.position.set(roseX, roseY, 0);
        ring.rotation.z = sgn * Math.PI * 0.5;
        const pane = makeMesh(`gable_rose_glass_${sgn > 0 ? 'l' : 'r'}`, roseGlassGeo, matGlow, false);
        pane.position.set(roseX, roseY, 0);
        pane.rotation.z = sgn * Math.PI * 0.5;
        animGroup.add(ring, pane);
    }
    gableGeo.dispose(); roseRingGeo.dispose(); roseGlassGeo.dispose();

    // 5. Recessed Front Door, Chocolate Leaf, Candy Porch Awning & Holiday Wreath Decal
    const doorFrame = markNamedPart(makeMesh('gingerbread_door_frame', makeRecessedPanel(L.doorW, L.doorH, 0.26 * S, 0.11 * S, 0.16 * S, 0.022 * S), matIcing));
    doorFrame.position.set(L.doorX, wallBaseY + L.doorH * 0.5, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('gingerbread_door_leaf', makeRoundedBox(L.doorW - 0.24 * S, L.doorH - 0.20 * S, 0.08 * S, 0.02 * S, 2, 2.45), matRoofWafer);
    doorLeaf.position.set(L.doorX, wallBaseY + L.doorH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorLeaf);

    const doorKnob = makeMesh('gingerbread_door_knob', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matCandyGold);
    doorKnob.position.set(L.doorX + 0.26 * S, wallBaseY + 0.80 * S, L.wallD * 0.5 + 0.11 * S);
    animGroup.add(doorKnob);

    const porchAwning = makeMesh('gingerbread_porch_awning', makeRoundedBox(1.56 * S, 0.13 * S, 0.74 * S, 0.04 * S, 2, 2.35), matCandyA);
    porchAwning.position.set(L.doorX, wallBaseY + L.doorH + 0.18 * S, L.wallD * 0.5 + 0.34 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);

    const awningTrim = makeMesh('porch_awning_icing', makeRoundedBox(1.62 * S, 0.08 * S, 0.12 * S, 0.03 * S, 2, 2.35), matIcing);
    awningTrim.position.set(L.doorX, wallBaseY + L.doorH + 0.07 * S, L.wallD * 0.5 + 0.67 * S);
    animGroup.add(awningTrim);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.60 * S, wallBaseY + 1.30 * S, L.wallD * 0.5],
            [L.doorX + sgn * 0.60 * S, wallBaseY + L.doorH + 0.12 * S, L.wallD * 0.5 + 0.58 * S],
            0.044 * S, matIcing, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 512px Festive Holiday Wreath Decal mounted cleanly on the door leaf
    const wreathDecalMat = makeCanvasDecal('mat_gb_wreath_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rRing = w * 0.34;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.lineWidth = w * 0.13;
        ctx2d.strokeStyle = '#247A45';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rRing, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.05;
        ctx2d.strokeStyle = '#42B36B';
        ctx2d.setLineDash([w * 0.06, w * 0.05]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rRing, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        for (let b = 0; b < 8; b++) {
            const ang = (b / 8) * Math.PI * 2;
            ctx2d.fillStyle = b % 2 === 0 ? '#E63946' : '#FFD166';
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * rRing, cy + Math.sin(ang) * rRing, w * 0.042, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#D93848';
        ctx2d.beginPath();
        ctx2d.ellipse(cx - w * 0.09, cy + rRing * 0.92, w * 0.11, w * 0.055, -0.35, 0, Math.PI * 2);
        ctx2d.ellipse(cx + w * 0.09, cy + rRing * 0.92, w * 0.11, w * 0.055, 0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFE066';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + rRing * 0.92, w * 0.048, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.08 });
    mountSurfaceDecal('door_holiday_wreath', doorLeaf, wreathDecalMat, [0.46 * S, 0.46 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.22 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Wafer-cookie stepping stones clamped strictly inside plinth
    const stepGeo = makeRoundedBox(0.68 * S, 0.07 * S, 0.34 * S, 0.025 * S, 1, 2.4);
    for (let si = 0; si < 3; si++) {
        const sz = Math.min(L.wallD * 0.5 + (0.28 + si * 0.30) * S, L.plinthD * 0.5 - 0.24 * S);
        const step = makeMesh(`wafer_step_${si + 1}`, stepGeo, si % 2 === 0 ? matBiscuit : matIcing);
        step.position.set(L.doorX + (si % 2 === 0 ? -0.04 : 0.04) * S, plinthTopY + 0.02 * S, sz);
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 6. 4-Sided Recessed Glowing Candy Windows with Cross Mullions & Icing Sills
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.11 * S, 0.24 * S, 0.03 * S, 1, 2.4);
    const mullionVGeo = makeRoundedBox(0.055 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.64 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 0.98 * S, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`gb_win_frame_${wi}`, winFrameGeo, matIcing);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`gb_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.018 * S, winY, wz + nz * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`gb_win_mullion_v_${wi}`, mullionVGeo, matIcing);
        mv.position.set(wx + nx * 0.048 * S, winY, wz + nz * 0.048 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`gb_win_mullion_h_${wi}`, mullionHGeo, matIcing);
        mh.position.set(wx + nx * 0.056 * S, winY, wz + nz * 0.056 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`gb_win_sill_${wi}`, winSillGeo, matCandyB);
        ws.position.set(wx + nx * 0.05 * S, winY - 0.45 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;

        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    // 7. Back-3/4 Storytelling: Rear Stacked Wafer-Roll Firewood Pile (Clamped on Plinth)
    const waferLogGeo = makeLatheProfile([
        [0, -0.34 * S], [0.095 * S, -0.34 * S], [0.095 * S, 0.34 * S], [0, 0.34 * S]
    ], 10);
    const rearLogZ = -Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.24 * S);
    for (const [li, lx, ly] of [
        [1, -0.68 * S, plinthTopY + 0.08 * S],
        [2, -0.46 * S, plinthTopY + 0.08 * S],
        [3, -0.57 * S, plinthTopY + 0.23 * S]
    ]) {
        const wlog = makeMesh(`rear_wafer_log_${li}`, waferLogGeo, matRoofWafer);
        wlog.position.set(lx, ly, rearLogZ);
        wlog.rotation.z = Math.PI * 0.5;
        animGroup.add(wlog);
    }
    waferLogGeo.dispose();

    // 8. Miniature Frosted Sugar-Pine Trees (Clamped Inside Plinth Corners)
    const treeTrunkGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.38 * S], [0, 0.38 * S]], 10);
    const treeConeBotGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0.02 * S], [0.42 * S, 0.14 * S], [0.22 * S, 0.48 * S], [0, 0.62 * S]
    ], 12);
    const treeConeTopGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0.02 * S], [0.30 * S, 0.12 * S], [0.12 * S, 0.42 * S], [0, 0.54 * S]
    ], 12);
    const treeStarGeo = makeSmoothBlob(0.09 * S, { wSeg: 8, hSeg: 6, amp: 0.18 });
    const treeXMax = L.plinthW * 0.5 - 0.54 * S;
    const treeZMax = L.plinthD * 0.5 - 0.54 * S;
    for (const [ti, tx, tz, tScale] of [
        [1, -treeXMax, treeZMax, 1.0],
        [2, treeXMax, treeZMax - 0.16 * S, 0.86]
    ]) {
        const trunk = makeMesh(`sugar_pine_trunk_${ti}`, treeTrunkGeo, matRoofWafer);
        trunk.position.set(tx, plinthTopY - 0.02 * S, tz);
        trunk.scale.setScalar(tScale);

        const coneBot = makeMesh(`sugar_pine_bot_${ti}`, treeConeBotGeo, matCandyB);
        coneBot.position.set(tx, plinthTopY + 0.24 * S * tScale, tz);
        coneBot.scale.setScalar(tScale);

        const coneTop = makeMesh(`sugar_pine_top_${ti}`, treeConeTopGeo, matIcing);
        coneTop.position.set(tx, plinthTopY + 0.66 * S * tScale, tz);
        coneTop.scale.setScalar(tScale);

        const star = makeMesh(`sugar_pine_star_${ti}`, treeStarGeo, matCandyGold);
        star.position.set(tx, plinthTopY + 1.22 * S * tScale, tz);
        star.scale.setScalar(tScale);

        animGroup.add(trunk, coneBot, coneTop, star);
    }
    treeTrunkGeo.dispose(); treeConeBotGeo.dispose(); treeConeTopGeo.dispose(); treeStarGeo.dispose();

    // 9. Structure Knob: Asymmetric Wafer Chimney, Twin Candy Canes & Hanging Peppermint Sign
    const chimX = L.wallW * 0.30;
    const chimZ = -L.wallD * 0.22;
    const chimH = L.wallH + L.pitchH + 0.42 * S;
    if (hasChimneyAndCanes) {
        const chimney = markNamedPart(makeMesh('gingerbread_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.06 * S, 2, 2.45, 0.88), matBiscuit));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);

        const chimIcingCap = makeMesh('chimney_icing_cap', makeRoundedBox(0.86 * S, 0.22 * S, 0.86 * S, 0.08 * S, 2, 2.3), matIcing);
        chimIcingCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);

        const smokeA = makeMesh('chimney_marshmallow_1', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.1 }), matSnow);
        smokeA.position.set(chimX + 0.04 * S, wallBaseY + chimH + 0.28 * S, chimZ);

        const smokeB = makeMesh('chimney_marshmallow_2', makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1 }), matSnow);
        smokeB.position.set(chimX + 0.20 * S, wallBaseY + chimH + 0.52 * S, chimZ - 0.06 * S);

        animGroup.add(chimney, chimIcingCap, smokeA, smokeB);

        // Twin J-Hook Candy Canes flanking the front entry path (strictly clamped inside plinth)
        const canePts = [
            [0, -0.04 * S, 0],
            [0, 0.55 * S, 0],
            [0, 1.06 * S, 0],
            [0.09 * S, 1.24 * S, 0],
            [0.24 * S, 1.28 * S, 0],
            [0.34 * S, 1.18 * S, 0],
            [0.35 * S, 1.03 * S, 0]
        ];
        const caneGeo = makeTaperedTube(canePts, 0.068 * S, 14, 8, { capEnds: true });
        const stripeRingGeo = makeLatheProfile([
            [0.062 * S, -0.045 * S], [0.076 * S, -0.045 * S], [0.076 * S, 0.045 * S], [0.062 * S, 0.045 * S], [0.062 * S, -0.045 * S]
        ], 10);
        const caneZ = Math.min(L.wallD * 0.5 + 0.62 * S, L.plinthD * 0.5 - 0.34 * S);
        for (const [ci, cx, flipX] of [[1, L.doorX - 0.72 * S, 1], [2, L.doorX + 0.72 * S, -1]]) {
            const clampedCx = clamp(cx, -(L.plinthW * 0.5 - 0.44 * S), L.plinthW * 0.5 - 0.44 * S, cx);
            const cane = markNamedPart(makeMesh(`candy_cane_${ci}`, caneGeo, matIcing));
            cane.position.set(clampedCx, plinthTopY, caneZ);
            cane.rotation.y = flipX > 0 ? 0 : Math.PI;
            animGroup.add(cane);
            for (const [ri, ry] of [[1, 0.24 * S], [2, 0.58 * S], [3, 0.90 * S]]) {
                const ring = makeMesh(`candy_cane_stripe_${ci}_${ri}`, stripeRingGeo, matCandyA);
                ring.position.set(clampedCx, plinthTopY + ry, caneZ);
                animGroup.add(ring);
            }
        }
        caneGeo.dispose(); stripeRingGeo.dispose();

        // Hanging Bakery Peppermint Signboard on Front-Right Corner
        const signX = L.wallW * 0.36;
        const signPostZ = L.wallD * 0.5 + 0.38 * S;
        makeStrutBetween('bakery_sign_arm', [signX, wallBaseY + 2.16 * S, L.wallD * 0.5 - 0.04 * S], [signX, wallBaseY + 2.16 * S, signPostZ + 0.36 * S], 0.032 * S, matCandyGold, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('bakery_sign_board', makeRoundedBox(0.11 * S, 0.46 * S, 0.58 * S, 0.03 * S, 2, 2.4), matIcing));
        signBoard.position.set(signX, wallBaseY + 1.72 * S, signPostZ + 0.14 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`bakery_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.16 * S, signPostZ + 0.14 * S + dz], [signX, wallBaseY + 1.94 * S, signPostZ + 0.14 * S + dz], 0.013 * S, matCandyGold, { parent: animGroup, embed: 0.015 * S });
        }

        const mintSignMat = makeCanvasDecal('mat_gb_peppermint_sign', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rMint = w * 0.42;
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFF8EE';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMint, 0, Math.PI * 2);
            ctx2d.fill();
            for (let s = 0; s < 6; s++) {
                const a0 = (s / 6) * Math.PI * 2;
                ctx2d.fillStyle = '#D93848';
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.arc(cx, cy, rMint * 0.94, a0, a0 + Math.PI / 6);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.strokeStyle = '#E6A93B';
            ctx2d.lineWidth = w * 0.05;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMint * 0.96, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10 });
        mountSurfaceDecal('bakery_sign_emblem', signBoard, mintSignMat, [0.36 * S, 0.36 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }
    gumdropGeo.dispose();

    // 10. Mandatory Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, plinthTopY, L.wallD * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.30 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasChimneyAndCanes) {
        addSocket('vfx_exhaust', animGroup, [chimX, wallBaseY + chimH + 0.22 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider(plinth, { name: 'col_gingerbread_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMesh, { name: 'col_gingerbread_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_gingerbread_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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