// Asset: striped_sugar_house | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Diorama Striped Sugar House with Flared Candy Roof, Frosting Scallops & Swirled Lollipops
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'striped_sugar_house',
    name: 'Striped Sugar House',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'candy', 'sugar', 'gingerbread', 'fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peppermint_cream', options: ['peppermint_cream', 'cotton_berry', 'lemon_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'icing_scallop', options: ['icing_scallop', 'wafer_gabled'] },
        hasCandyChimneyAndLollipops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Peppermint Cream Cottage',
            values: { colorway: 'peppermint_cream', accentColor: '', footprintWidth: 4.2, roofStyle: 'icing_scallop', hasCandyChimneyAndLollipops: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Wafer Hut',
            values: { colorway: 'lemon_mint', accentColor: '', footprintWidth: 3.6, roofStyle: 'wafer_gabled', hasCandyChimneyAndLollipops: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Berry Confectionery',
            values: { colorway: 'cotton_berry', accentColor: '', footprintWidth: 4.8, roofStyle: 'icing_scallop', hasCandyChimneyAndLollipops: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Sugar Lantern Night',
            values: { colorway: 'peppermint_cream', accentColor: '#FF9E2C', footprintWidth: 4.5, roofStyle: 'icing_scallop', hasCandyChimneyAndLollipops: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Berry Wafer Dormer',
            values: { colorway: 'cotton_berry', accentColor: '#5EB5E8', footprintWidth: 4.2, roofStyle: 'wafer_gabled', hasCandyChimneyAndLollipops: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['peppermint_lamp_post', 'gingerbread_garden_gate', 'swirl_lollipop_tree', 'frosted_cupcake_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peppermint_cream', 'cotton_berry', 'lemon_mint'], 'peppermint_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['icing_scallop', 'wafer_gabled'], 'icing_scallop');
    const hasCandyChimneyAndLollipops = options.hasCandyChimneyAndLollipops !== undefined ? Boolean(options.hasCandyChimneyAndLollipops) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCandyChimneyAndLollipops, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        peppermint_cream: { wall: '#FFF6E5', stripe: '#D93B54', trim: '#56C9A8', wafer: '#C98A4B', roof: '#E56B7F', icing: '#FFFFFF', glow: '#FFAE42' },
        cotton_berry: { wall: '#FFF3F8', stripe: '#E05297', trim: '#5EB5E8', wafer: '#8A5A44', roof: '#B86FD6', icing: '#FFFDFB', glow: '#FFB86C' },
        lemon_mint: { wall: '#FFF9DF', stripe: '#3BB28A', trim: '#F2B830', wafer: '#BA7E45', roof: '#52C4A0', icing: '#FFFDF7', glow: '#FFD15C' }
    };
    const pal = PALETTES[colorway] || PALETTES.peppermint_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.95, 0.94);
    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.24 * S,
        plinthD: 4.65 * S,
        wallW: footprintWidth * S,
        wallH: 2.50 * S,
        wallD: 3.35 * S,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.25 * S,
        pitchH: 1.88 * S,
        roofThick: 0.17 * S,
        roofSag: 0.11 * S,
        doorX: -0.34 * S,
        hasExtras: hasCandyChimneyAndLollipops ? 1 : 0
    });

    const matWall = makeMat('mat_sugar_wall', 'primary_surface', { color: pal.wall, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matStripe = makeMat('mat_sugar_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.24, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matWafer = makeMat('mat_wafer_plinth', 'wood_natural', {
        color: pal.wafer, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIcing = makeMat('mat_icing_white', 'primary_surface', { color: pal.icing, roughness: 0.44, metalness: 0.02 });
    const matTrim = makeMat('mat_mint_trim', 'cloth_accent', { color: pal.trim, roughness: 0.34, metalness: 0.05 });
    const matRoof = makeMat('mat_roof_candy', 'primary_surface', {
        color: pal.roof, roughness: 0.38, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_brass_candy', 'metal_hardware', {
        color: '#D8A24A', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peppermint_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sugar_wall) matByName.mat_sugar_wall.color.set(p.wall);
        if (matByName.mat_sugar_stripe) matByName.mat_sugar_stripe.color.set(p.stripe);
        if (matByName.mat_wafer_plinth) matByName.mat_wafer_plinth.color.set(p.wafer);
        if (matByName.mat_icing_white) matByName.mat_icing_white.color.set(p.icing);
        if (matByName.mat_mint_trim) matByName.mat_mint_trim.color.set(p.trim);
        if (matByName.mat_roof_candy) matByName.mat_roof_candy.color.set(p.roof);
        if (matByName.mat_window_glow) {
            matByName.mat_window_glow.color.set(g);
            setDayEmissive(matByName.mat_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_window_glow, g, 1.45);
        }
    });

    // 1. Biscuit Plinth & Frosting Lawn Cap
    const plinth = markNamedPart(makeMesh('sugar_wafer_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matWafer));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnCap = makeMesh('sugar_frosting_pad', makeRoundedBox(L.plinthW - 0.22 * S, 0.06 * S, L.plinthD - 0.22 * S, 0.03 * S, 2, 2.5), matIcing);
    lawnCap.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(lawnCap);

    const stepGeo = makeRoundedBox(0.56 * S, 0.05 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    for (let si = 0; si < 2; si++) {
        const stepZ = Math.min(L.plinthD * 0.5 - 0.24 * S, L.wallD * 0.5 + (0.28 + si * 0.30) * S);
        const step = makeMesh(`wafer_step_${si + 1}`, stepGeo, si % 2 === 0 ? matWafer : matTrim);
        step.position.set(L.doorX + (si === 1 ? 0.06 * S : 0), L.plinthH + 0.055 * S, stepZ);
        step.rotation.y = si === 1 ? 0.06 : -0.04;
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 2. Tapered Sugar Walls, Wafer Dado & 3D Vertical Candy Stripes (All 4 Sides)
    const wallBaseY = L.plinthH + 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('sugar_house_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('sugar_wafer_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.46 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matWafer);
    dadoMesh.position.set(0, wallBaseY + 0.23 * S, 0);
    animGroup.add(dadoMesh);

    const taperDrop = 1 - L.wallTaper;
    const slopeZ = Math.atan2(L.wallD * 0.5 * taperDrop, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * taperDrop, L.wallH);
    const midTaper = 1 - taperDrop * 0.5;

    const vStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.wallH - 0.44 * S, 0.07 * S, 0.022 * S, 1, 2.55));
    const stripeCenterY = wallBaseY + 0.42 * S + (L.wallH - 0.44 * S) * 0.5;
    const stripeFracY = (stripeCenterY - wallBaseY) / L.wallH;
    const stripeTaper = 1 - taperDrop * stripeFracY;
    const frontStripeXs = [-L.wallW * 0.34, L.wallW * 0.08, L.wallW * 0.36];
    for (const [idx, sx] of frontStripeXs.entries()) {
        const sf = makeMesh(`sugar_stripe_front_${idx + 1}`, vStripeGeo, matStripe);
        sf.position.set(sx, stripeCenterY, L.wallD * 0.5 * stripeTaper + 0.012 * S);
        sf.rotation.x = -slopeZ;
        animGroup.add(sf);
    }
    const backStripeXs = [-L.wallW * 0.34, 0, L.wallW * 0.34];
    for (const [idx, sx] of backStripeXs.entries()) {
        const sb = makeMesh(`sugar_stripe_back_${idx + 1}`, vStripeGeo, matStripe);
        sb.position.set(sx, stripeCenterY, -(L.wallD * 0.5 * stripeTaper + 0.012 * S));
        sb.rotation.set(0, Math.PI, 0);
        sb.rotateX(-slopeZ);
        animGroup.add(sb);
    }
    const sideStripeZs = [-L.wallD * 0.30, L.wallD * 0.30];
    for (const side of [-1, 1]) {
        for (const [idx, sz] of sideStripeZs.entries()) {
            const ss = makeMesh(`sugar_stripe_${side > 0 ? 'l' : 'r'}_${idx + 1}`, vStripeGeo, matStripe);
            ss.position.set(side * (L.wallW * 0.5 * stripeTaper + 0.012 * S), stripeCenterY, sz);
            ss.rotation.set(0, side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
            ss.rotateX(-slopeX);
            animGroup.add(ss);
        }
    }
    vStripeGeo.dispose();

    // Corner Candy-Cane Columns + Icing Collars
    const rCol = 0.14 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.12, 0], [rCol * 1.12, 0.12 * S], [rCol, 0.18 * S],
        [rCol * 0.94, L.wallH - 0.16 * S], [rCol * 1.16, L.wallH - 0.08 * S], [rCol * 1.16, L.wallH + 0.02 * S], [0, L.wallH + 0.02 * S]
    ], 12);
    const ringGeo = makeRoundedBox(rCol * 2.55, 0.11 * S, rCol * 2.55, 0.035 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.wallW * 0.475 * midTaper);
            const cz = sz * (L.wallD * 0.475 * midTaper);
            const col = makeMesh(`candy_corner_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matStripe);
            col.position.set(cx, wallBaseY, cz);
            animGroup.add(col);
            for (const [bi, by] of [[1, 0.52 * S], [2, 1.32 * S], [3, 2.12 * S]]) {
                const band = makeMesh(`candy_col_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bi}`, ringGeo, matIcing);
                band.position.set(cx, wallBaseY + by, cz);
                animGroup.add(band);
            }
        }
    }
    colGeo.dispose();
    ringGeo.dispose();

    // 3. Flared Striped Candy Roof (ridgeAxis: 'x'), Gables & Structural Roof Style
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('sugar_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('sugar_ridge_icing', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.24 * S, 0.28 * S, 0.07 * S, 2, 2.4)), matIcing);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    // Gable Walls matched to evalFlaredRoofY(..., 'x')
    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`sugar_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.wallW * 0.435), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Roof Candy Stripes draping front & back slopes
    const roofStripeCount = 5;
    for (let i = 0; i < roofStripeCount; i++) {
        const frac = (i + 0.5) / roofStripeCount - 0.5;
        const rx = frac * (L.roofW - 0.42 * S);
        for (const sideZ of [-1, 1]) {
            const zTop = sideZ * 0.16 * S;
            const zBot = sideZ * (L.roofD * 0.47);
            const yTop = roofBaseY + evalFlaredRoofY(rx, zTop, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.055 * S;
            const yBot = roofBaseY + evalFlaredRoofY(rx, zBot, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.055 * S;
            const spanLen = Math.hypot(zBot - zTop, yBot - yTop);
            const strip = makeMesh(
                `roof_candy_stripe_${sideZ > 0 ? 'f' : 'b'}_${i + 1}`,
                makeRoundedBox(0.24 * S, 0.07 * S, spanLen, 0.022 * S, 1, 2.5),
                i % 2 === 0 ? matStripe : matIcing
            );
            strip.position.set(rx, (yTop + yBot) * 0.5, (zTop + zBot) * 0.5);
            strip.rotation.x = Math.atan2(-(yBot - yTop), zBot - zTop);
            animGroup.add(strip);
        }
    }

    // Structural Knob: roofStyle ('icing_scallop' vs 'wafer_gabled')
    const rGumdrop = 0.16 * S;
    const gumdropGeo = makeLatheProfile([
        [0, 0], [rGumdrop, 0], [rGumdrop * 0.96, 0.10 * S], [rGumdrop * 0.68, 0.22 * S], [0, 0.27 * S]
    ], 12);

    if (roofStyle === 'icing_scallop') {
        const dripGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.85, seed: 17 });
        const dripCount = 6;
        for (const sideZ of [-1, 1]) {
            const ez = sideZ * (L.roofD * 0.49);
            const ey = roofBaseY + evalFlaredRoofY(0, ez, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.04 * S;
            for (let di = 0; di < dripCount; di++) {
                const dx = ((di + 0.5) / dripCount - 0.5) * (L.roofW - 0.28 * S);
                const drip = makeMesh(`eave_icing_drip_${sideZ > 0 ? 'f' : 'b'}_${di + 1}`, dripGeo, matIcing);
                drip.position.set(dx, ey, ez);
                animGroup.add(drip);
            }
        }
        dripGeo.dispose();

        for (let gi = 0; gi < 5; gi++) {
            const gx = ((gi + 0.5) / 5 - 0.5) * (L.roofW - 0.55 * S);
            const gum = makeMesh(`ridge_gumdrop_${gi + 1}`, gumdropGeo, gi % 2 === 0 ? matTrim : matStripe);
            gum.position.set(gx, roofBaseY + L.pitchH + 0.16 * S, 0);
            animGroup.add(gum);
        }
    } else {
        // 'wafer_gabled': miniature front sugar dormer + porthole + end finials
        const dormW = 1.18 * S, dormH = 0.86 * S, dormD = 1.05 * S;
        const dormY = roofBaseY + L.pitchH * 0.48;
        const dormZ = L.roofD * 0.22;
        const dormBody = markNamedPart(makeMesh('sugar_dormer_body', makeRoundedBox(dormW, dormH, dormD, 0.05 * S, 2, 2.5), matWall));
        dormBody.position.set(0.32 * S, dormY, dormZ);
        const dormRoof = makeMesh('sugar_dormer_roof', makeFlaredRoof(dormW + 0.34 * S, 0.52 * S, dormD + 0.30 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'z' }), matWafer);
        dormRoof.position.set(0.32 * S, dormY + dormH * 0.44, dormZ + 0.04 * S);
        const dormFrame = makeMesh('sugar_dormer_window_frame', makeRecessedPanel(0.56 * S, 0.52 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTrim);
        dormFrame.position.set(0.32 * S, dormY + 0.02 * S, dormZ + dormD * 0.5 + 0.01 * S);
        const dormGlow = makeMesh('sugar_dormer_window_glow', makeRoundedBox(0.38 * S, 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormGlow.position.set(0.32 * S, dormY + 0.02 * S, dormZ + dormD * 0.5 + 0.02 * S);
        animGroup.add(dormBody, dormRoof, dormFrame, dormGlow);

        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`ridge_finial_${sgn > 0 ? 'l' : 'r'}`, gumdropGeo, matTrim);
            fin.position.set(sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.16 * S, 0);
            animGroup.add(fin);
        }
    }
    gumdropGeo.dispose();

    // 4. Recessed Biscuit Front Door, Peppermint Crest & Striped Porch Awning
    const doorFrame = markNamedPart(makeMesh('sugar_front_door', makeRecessedPanel(1.08 * S, 1.72 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.022 * S), matWafer));
    doorFrame.position.set(L.doorX, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorTrimArch = makeMesh('sugar_door_icing_arch', makeRoundedBox(1.22 * S, 0.16 * S, 0.28 * S, 0.05 * S, 2, 2.4), matIcing);
    doorTrimArch.position.set(L.doorX, wallBaseY + 1.74 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorTrimArch);

    const doorKnob = makeMesh('sugar_door_knob', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(L.doorX + 0.30 * S, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.13 * S);
    animGroup.add(doorKnob);

    const awningW = 1.56 * S, awningD = 0.78 * S;
    const porchAwning = markNamedPart(makeMesh('sugar_porch_awning', makeRoundedBox(awningW, 0.13 * S, awningD, 0.04 * S, 2, 2.4), matIcing));
    porchAwning.position.set(L.doorX, wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.36 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);

    for (let ai = -1; ai <= 1; ai++) {
        const awStripe = makeMesh(`awning_stripe_${ai + 2}`, makeRoundedBox(0.28 * S, 0.05 * S, awningD - 0.04 * S, 0.015 * S, 1, 2.5), matStripe);
        awStripe.position.set(L.doorX + ai * 0.46 * S, wallBaseY + 2.04 * S, L.wallD * 0.5 + 0.37 * S);
        awStripe.rotation.x = 0.28;
        animGroup.add(awStripe);
    }
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_candy_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.60 * S, wallBaseY + 1.46 * S, L.wallD * 0.5 - 0.02 * S],
            [L.doorX + sgn * 0.60 * S, wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.62 * S],
            0.046 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 512px Peppermint Swirl Crest Decal (circular clip, zero square overhang)
    const drawPeppermintSwirl = (ctx2d, w, h, cBg, cSwirl, cRim) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = cBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = cSwirl;
        for (let k = 0; k < 6; k++) {
            const a0 = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.quadraticCurveTo(
                cx + Math.cos(a0 + 0.35) * r * 0.62,
                cy + Math.sin(a0 + 0.35) * r * 0.62,
                cx + Math.cos(a0 + 0.12) * r,
                cy + Math.sin(a0 + 0.12) * r
            );
            ctx2d.arc(cx, cy, r, a0 + 0.12, a0 + 0.48);
            ctx2d.quadraticCurveTo(
                cx + Math.cos(a0 + 0.68) * r * 0.58,
                cy + Math.sin(a0 + 0.68) * r * 0.58,
                cx, cy
            );
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = cRim;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();
    };

    const crestMat = makeCanvasDecal('mat_peppermint_crest', (ctx2d, w, h) => {
        drawPeppermintSwirl(ctx2d, w, h, '#FFFDF8', pal.stripe, pal.trim);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.06, clipCircle: true });

    const crestMedallion = makeMesh('door_peppermint_medallion', makeRoundedBox(0.46 * S, 0.46 * S, 0.10 * S, 0.18 * S, 2, 2.2), matIcing);
    crestMedallion.position.set(L.doorX, wallBaseY + 2.28 * S, L.wallD * 0.5 * (1 - taperDrop * 0.9) + 0.06 * S);
    animGroup.add(crestMedallion);
    mountSurfaceDecal('door_peppermint_decal', crestMedallion, crestMat, [0.38 * S, 0.38 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Recessed Glowing Candy Windows (All 4 Sides including Twin Rear Windows)
    const winFrameGeo = makeRecessedPanel(0.80 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.60 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.94 * S, 0.10 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.055 * S, 0.64 * S, 0.035 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.60 * S, 0.055 * S, 0.035 * S, 0.01 * S, 1, 2.5);

    const winY = wallBaseY + 1.46 * S;
    const taperAtWin = 1 - taperDrop * ((winY - wallBaseY) / L.wallH);
    const windowsSpec = [
        [1, L.wallW * 0.25, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.23, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.23, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowsSpec) {
        const wf = makeMesh(`sugar_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wg = makeMesh(`sugar_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.015 * S, winY, wz + nz * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`sugar_win_mul_v_${wi}`, mullionVGeo, matIcing);
        mv.position.set(wx + nx * 0.052 * S, winY, wz + nz * 0.052 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`sugar_win_mul_h_${wi}`, mullionHGeo, matIcing);
        mh.position.set(wx + nx * 0.058 * S, winY, wz + nz * 0.058 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`sugar_win_sill_${wi}`, sillGeo, matIcing);
        ws.position.set(wx + nx * 0.045 * S, winY - 0.43 * S, wz + nz * 0.045 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    // Plinth Cotton-Candy Shrubs (clamped strictly inside plinth bounds)
    const shrubGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.05, seed: 31 });
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz, matB] of [
        [1, clamp(L.wallW * 0.34, -maxPropX, maxPropX, 1.2 * S), clamp(L.wallD * 0.5 + 0.30 * S, -maxPropZ, maxPropZ, 1.9 * S), matTrim],
        [2, clamp(-L.wallW * 0.36, -maxPropX, maxPropX, -1.3 * S), clamp(L.wallD * 0.5 + 0.28 * S, -maxPropZ, maxPropZ, 1.9 * S), matStripe],
        [3, clamp(-L.wallW * 0.30, -maxPropX, maxPropX, -1.1 * S), clamp(-(L.wallD * 0.5 + 0.28 * S), -maxPropZ, maxPropZ, -1.9 * S), matTrim]
    ]) {
        const shrub = makeMesh(`cotton_candy_bush_${bi}`, shrubGeo, matB);
        shrub.position.set(bx, L.plinthH + 0.20 * S, bz);
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // 6. Hero Asymmetric Extras (Striped Sugar Chimney, Swirled Lollipops & Hanging Candy Sign)
    let chimneyTopY = roofBaseY + L.pitchH + 0.18 * S;
    const chimX = L.wallW * 0.30, chimZ = -L.wallD * 0.20;
    if (hasCandyChimneyAndLollipops) {
        const chimH = L.wallH + L.pitchH + 0.46 * S;
        const chimney = markNamedPart(makeMesh('sugar_candy_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.07 * S, 2, 2.45, 0.88), matWall));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        animGroup.add(chimney);

        for (const [ci, cyFrac] of [[1, 0.72], [2, 0.86]]) {
            const bandScale = 1 - 0.12 * cyFrac;
            const cBand = makeMesh(`chimney_stripe_band_${ci}`, makeRoundedBox(0.73 * S * bandScale, 0.16 * S, 0.73 * S * bandScale, 0.04 * S, 1, 2.5), matStripe);
            cBand.position.set(chimX, wallBaseY + chimH * cyFrac, chimZ);
            animGroup.add(cBand);
        }

        const chimCrown = makeMesh('chimney_icing_crown', makeRoundedBox(0.84 * S, 0.20 * S, 0.84 * S, 0.07 * S, 2, 2.4), matIcing);
        chimCrown.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimCrown);

        // Cotton-candy steam puffs seated directly into the chimney flue (zero floating)
        const puffA = makeMesh('chimney_sugar_puff_1', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.12, scaleY: 0.92, scaleZ: 1.05, seed: 5 }), matIcing);
        puffA.position.set(chimX + 0.03 * S, wallBaseY + chimH + 0.24 * S, chimZ);
        const puffB = makeMesh('chimney_sugar_puff_2', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0, seed: 11 }), matIcing);
        puffB.position.set(chimX + 0.14 * S, wallBaseY + chimH + 0.50 * S, chimZ - 0.05 * S);
        animGroup.add(puffA, puffB);
        chimneyTopY = wallBaseY + chimH + 0.16 * S;

        // Twin Giant Swirled Lollipops clamped inside plinth
        const rStick = 0.045 * S;
        const rDisc = 0.36 * S;
        const stickGeo = makeLatheProfile([[0, 0], [rStick * 1.3, 0], [rStick, 0.08 * S], [rStick, 1.28 * S], [0, 1.28 * S]], 10);
        const discGeo = makeRoundedBox(rDisc * 2, rDisc * 2, 0.16 * S, rDisc * 0.92, 2, 2.05);
        const lolliMat = makeCanvasDecal('mat_lollipop_swirl', (ctx2d, w, h) => {
            drawPeppermintSwirl(ctx2d, w, h, '#FFFDF8', pal.stripe, pal.icing);
        }, { width: 512, height: 512, roughness: 0.22, metalness: 0.06, clipCircle: true });

        const lolliCoords = [
            [1, clamp(-L.plinthW * 0.42, -maxPropX, maxPropX, -2.0 * S), clamp(L.wallD * 0.34, -maxPropZ, maxPropZ, 1.1 * S), 0.16],
            [2, clamp(L.plinthW * 0.42, -maxPropX, maxPropX, 2.0 * S), clamp(-L.wallD * 0.26, -maxPropZ, maxPropZ, -0.9 * S), -0.18]
        ];
        for (const [li, lx, lz, lRotY] of lolliCoords) {
            const stick = makeMesh(`lollipop_stick_${li}`, stickGeo, matIcing);
            stick.position.set(lx, L.plinthH - 0.02 * S, lz);
            const disc = markNamedPart(makeMesh(`lollipop_head_${li}`, discGeo, matStripe));
            disc.position.set(lx, L.plinthH + 1.48 * S, lz);
            disc.rotation.y = lRotY;
            animGroup.add(stick, disc);
            mountSurfaceDecal(`lollipop_swirl_f_${li}`, disc, lolliMat, [rDisc * 1.72, rDisc * 1.72], {
                face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
            });
            mountSurfaceDecal(`lollipop_swirl_b_${li}`, disc, lolliMat, [rDisc * 1.72, rDisc * 1.72], {
                face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
            });
        }
        stickGeo.dispose();
        discGeo.dispose();

        // Hanging Sugar Shop Signboard bridged by twin brass chains
        const signX = L.wallW * 0.38;
        const signWallZ = L.wallD * 0.5 * (1 - taperDrop * 0.85);
        const signMidZ = signWallZ + 0.44 * S;
        makeStrutBetween('candy_sign_arm', [signX, wallBaseY + 2.18 * S, signWallZ - 0.04 * S], [signX, wallBaseY + 2.18 * S, signMidZ + 0.34 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('candy_sign_plaque', makeRoundedBox(0.11 * S, 0.48 * S, 0.64 * S, 0.03 * S, 2, 2.5), matWafer));
        signBoard.position.set(signX, wallBaseY + 1.72 * S, signMidZ);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(
                `candy_sign_chain_${dz > 0 ? 'f' : 'b'}`,
                [signX, wallBaseY + 2.18 * S, signMidZ + dz],
                [signX, wallBaseY + 1.94 * S, signMidZ + dz],
                0.013 * S, matBrass, { parent: animGroup, embed: 0.016 * S }
            );
        }
        const signDecalMat = makeCanvasDecal('mat_candy_sign_art', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF7EA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.stripe;
            ctx2d.lineWidth = 22;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = pal.stripe;
            ctx2d.font = 'bold 92px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SUGAR', w * 0.5, h * 0.42, w * 0.78);
            ctx2d.fillStyle = pal.trim;
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.fillText('HOUSE', w * 0.5, h * 0.68, w * 0.78);
        }, { width: 512, height: 384, roughness: 0.36, metalness: 0.05 });
        mountSurfaceDecal('candy_sign_face_r', signBoard, signDecalMat, [0.54 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('candy_sign_face_l', signBoard, signDecalMat, [0.54 * S, 0.38 * S], { face: '-x', surfaceOffset: 0.006 * S, parent: animGroup });
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.05 * S, L.wallD * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasCandyChimneyAndLollipops) {
        addSocket('vfx_exhaust', animGroup, [chimX, chimneyTopY, chimZ], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider(plinth, { name: 'col_sugar_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMesh, { name: 'col_sugar_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_sugar_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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