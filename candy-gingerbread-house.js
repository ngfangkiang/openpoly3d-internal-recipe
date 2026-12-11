// Asset: candy_gingerbread_house | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi gingerbread cottage on cookie-frosting plinth, flared glaze roof, recessed glowing windows, and optional lollipop garden & wafer chimney.

export const meta = {
    id: 'candy_gingerbread_house',
    name: 'Fairytale Candy Gingerbread House',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'candy', 'gingerbread', 'fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_ginger', options: ['strawberry_ginger', 'mint_chocolate', 'blueberry_macaron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasLollipopGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Gingerbread', values: { colorway: 'strawberry_ginger', accentColor: '', footprintWidth: 4.4, hasLollipopGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Biscuit Cottage', values: { colorway: 'strawberry_ginger', accentColor: '', footprintWidth: 3.8, hasLollipopGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mint Patisserie', values: { colorway: 'mint_chocolate', accentColor: '', footprintWidth: 5.0, hasLollipopGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sugar Lantern Night', values: { colorway: 'blueberry_macaron', accentColor: '#FF9E2C', footprintWidth: 4.4, hasLollipopGarden: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Wafer Chalet', values: { colorway: 'mint_chocolate', accentColor: '#FF6B9D', footprintWidth: 4.7, hasLollipopGarden: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lollipop_street_lamp', 'gingerbread_village_guard', 'gumdrop_fountain_plaza', 'wafer_bridge_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_ginger', 'mint_chocolate', 'blueberry_macaron'], 'strawberry_ginger');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasLollipopGarden = options.hasLollipopGarden !== undefined ? Boolean(options.hasLollipopGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasLollipopGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_ginger: {
            ginger: '#C6824B', wafer: '#8D522D', plinth: '#E6C99E',
            frosting: '#FFF6EC', roof: '#F06C9B', candy: '#E83F6F',
            pop: '#FFD166', bush: '#7ED9A4', glow: '#FF9E2C'
        },
        mint_chocolate: {
            ginger: '#B87648', wafer: '#633B24', plinth: '#D8C3A5',
            frosting: '#F4FFF8', roof: '#5BC8AF', candy: '#FF6B8B',
            pop: '#FFE066', bush: '#80DFC4', glow: '#FFB74D'
        },
        blueberry_macaron: {
            ginger: '#C48A5E', wafer: '#744835', plinth: '#DDD1E8',
            frosting: '#FFF5FB', roof: '#6E7BF2', candy: '#FF5C93',
            pop: '#7CE8FF', bush: '#96B5FF', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_ginger;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.93;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.05) * S,
        plinthH: 0.24 * S,
        plinthD: 4.65 * S,
        frostCapH: 0.08 * S,
        wallW: footprintWidth * S,
        wallH: 2.52 * S,
        wallD: 3.36 * S,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.28 * S,
        pitchH: 1.92 * S,
        roofThick: 0.18 * S,
        roofSag: Math.max(0.10, roleProfile.roofSag || 0.11) * S,
        doorX: -0.34 * S,
        hasLollipopGarden: hasLollipopGarden ? 1 : 0
    });

    const matGinger = makeMat('mat_candy_ginger', 'primary_surface', { color: pal.ginger, roughness: 0.86, metalness: 0.02, microKind: 'cork' });
    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', { color: pal.wafer, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket' });
    const matPlinth = makeMat('mat_candy_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matFrosting = makeMat('mat_candy_frosting', 'secondary_trim', { color: pal.frosting, roughness: 0.44, metalness: 0.02 });
    const matRoof = makeMat('mat_candy_roof', 'primary_surface', { color: pal.roof, roughness: 0.34, metalness: 0.04, microKind: 'roof_tiles' });
    const matCandy = makeMat('mat_candy_accent', 'cloth_accent', { color: pal.candy, roughness: 0.18, metalness: 0.08 });
    const matPop = makeMat('mat_candy_pop', 'organic_skin', { color: pal.pop, roughness: 0.22, metalness: 0.06 });
    const matBush = makeMat('mat_candy_bush', 'secondary_trim', { color: pal.bush, roughness: 0.56, metalness: 0.02 });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_candy_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_ginger;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_ginger) matByName.mat_candy_ginger.color.set(p.ginger);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_plinth) matByName.mat_candy_plinth.color.set(p.plinth);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_roof) matByName.mat_candy_roof.color.set(p.roof);
        if (matByName.mat_candy_accent) matByName.mat_candy_accent.color.set(p.candy);
        if (matByName.mat_candy_pop) matByName.mat_candy_pop.color.set(p.pop);
        if (matByName.mat_candy_bush) matByName.mat_candy_bush.color.set(p.bush);
        if (matByName.mat_candy_window_glow) {
            matByName.mat_candy_window_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_candy_window_glow, g, 1.45);
        }
    });

    // 1. Cookie Plinth & Stepped Frosting Lawn
    const plinth = markNamedPart(makeMesh('candy_cookie_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const frostBase = makeMesh('candy_frosting_deck', makeRoundedBox(L.plinthW - 0.16 * S, L.frostCapH, L.plinthD - 0.16 * S, 0.035 * S, 2, 2.4), matFrosting);
    frostBase.position.set(0, L.plinthH + L.frostCapH * 0.5 - 0.015 * S, 0);
    animGroup.add(frostBase);

    const deckTopY = L.plinthH + L.frostCapH - 0.015 * S;
    const wallBaseY = deckTopY - 0.02 * S;

    // 2. Primary Gingerbread Walls, Wafer Dado & Piping Band
    const wallMesh = markNamedPart(makeMesh('candy_gingerbread_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, wallTaper), matGinger));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const waferDado = makeMesh('candy_wafer_dado', makeRoundedBox(L.wallW + 0.09 * S, 0.54 * S, L.wallD + 0.09 * S, 0.05 * S, 2, 2.5), matWafer);
    waferDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(waferDado);

    const icingBand = makeMesh('candy_mid_icing_band', makeRoundedBox(L.wallW + 0.13 * S, 0.11 * S, L.wallD + 0.13 * S, 0.04 * S, 2, 2.4), matFrosting);
    icingBand.position.set(0, wallBaseY + 0.56 * S, 0);
    animGroup.add(icingBand);

    // 4 Corner Candy-Cane Pilasters with Gumdrop Caps
    const rCol = 0.13 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.15, 0], [rCol * 1.15, 0.12 * S],
        [rCol, 0.16 * S], [rCol * 0.94, L.wallH - 0.10 * S],
        [rCol * 1.18, L.wallH - 0.04 * S], [rCol * 1.18, L.wallH + 0.04 * S], [0, L.wallH + 0.04 * S]
    ], 12);
    const colRingGeo = makeLatheProfile([
        [0, -0.05 * S], [rCol * 1.12, -0.05 * S], [rCol * 1.12, 0.05 * S], [0, 0.05 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.wallW * 0.485);
            const cz = sz * (L.wallD * 0.485);
            const col = makeMesh(`candy_corner_cane_${tag}`, colGeo, matFrosting);
            col.position.set(cx, wallBaseY, cz);
            animGroup.add(col);
            for (const [ri, frac] of [0.28, 0.54, 0.78].entries()) {
                const band = makeMesh(`candy_corner_stripe_${tag}_${ri + 1}`, colRingGeo, matCandy);
                band.position.set(cx, wallBaseY + L.wallH * frac, cz);
                animGroup.add(band);
            }
        }
    }
    colGeo.dispose();
    colRingGeo.dispose();

    // 3. Flared Frosted Roof, Gables & Candy Ridge Ornamentation
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('candy_frosted_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('candy_icing_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.06 * S, 2, 2.4)), matFrosting));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    // Gumdrops crowning the roof ridge (top-down + 3/4 silhouette read)
    const gumGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0 });
    const ridgeCount = 5;
    for (let i = 0; i < ridgeCount; i++) {
        const rx = -L.roofW * 0.36 + (i / (ridgeCount - 1)) * (L.roofW * 0.72);
        const gum = makeMesh(`roof_ridge_gumdrop_${i + 1}`, gumGeo, i % 2 === 0 ? matCandy : matPop);
        gum.position.set(rx, roofBaseY + L.pitchH + 0.24 * S, 0);
        animGroup.add(gum);
    }

    // Scalloped icing pearls along front & back eaves
    const pearlGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.05 });
    const eaveCount = 7;
    const eaveY = roofBaseY + evalFlaredRoofY(0, L.roofD * 0.48, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.02 * S;
    for (const sz of [-1, 1]) {
        for (let i = 0; i < eaveCount; i++) {
            const ex = -L.roofW * 0.44 + (i / (eaveCount - 1)) * (L.roofW * 0.88);
            const pearl = makeMesh(`eave_icing_${sz > 0 ? 'f' : 'b'}_${i + 1}`, pearlGeo, matFrosting);
            pearl.position.set(ex, eaveY, sz * (L.roofD * 0.485));
            animGroup.add(pearl);
        }
    }
    pearlGeo.dispose();

    // Exact-fit gable walls using matching ridgeAxis: 'x'
    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`candy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matGinger);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 4. Recessed Chocolate-Wafer Front Door, Awning & Peppermint Wreath Decal
    const doorFrame = markNamedPart(makeMesh('candy_front_door', makeRecessedPanel(1.08 * S, 1.72 * S, 0.24 * S, 0.11 * S, 0.16 * S, 0.022 * S), matWafer));
    doorFrame.position.set(L.doorX, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('candy_door_knob', makeLatheProfile([[0, 0], [0.03 * S, 0], [0.03 * S, 0.05 * S], [0.065 * S, 0.08 * S], [0.055 * S, 0.12 * S], [0, 0.12 * S]], 10), matBrass);
    doorKnob.position.set(L.doorX + 0.30 * S, wallBaseY + 0.84 * S, L.wallD * 0.5 + 0.03 * S);
    doorKnob.rotation.x = Math.PI * 0.5;
    animGroup.add(doorKnob);

    const porchRoof = markNamedPart(makeMesh('candy_porch_awning', makeRoundedBox(1.56 * S, 0.14 * S, 0.74 * S, 0.04 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.doorX, wallBaseY + 1.90 * S, L.wallD * 0.5 + 0.34 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);

    const porchTrim = makeMesh('candy_porch_frosting_trim', makeRoundedBox(1.62 * S, 0.08 * S, 0.12 * S, 0.03 * S, 2, 2.4), matFrosting);
    porchTrim.position.set(L.doorX, wallBaseY + 1.79 * S, L.wallD * 0.5 + 0.67 * S);
    animGroup.add(porchTrim);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_cane_brace_${sgn > 0 ? 'l' : 'r'}`, [L.doorX + sgn * 0.60 * S, wallBaseY + 1.36 * S, L.wallD * 0.5], [L.doorX + sgn * 0.60 * S, wallBaseY + 1.80 * S, L.wallD * 0.5 + 0.58 * S], 0.045 * S, matFrosting, { parent: animGroup, embed: 0.03 * S });
    }

    // Wafer stepping stones clamped inside front plinth
    const stepGeo = makeRoundedBox(0.76 * S, 0.06 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const maxStepZ = L.plinthD * 0.5 - 0.24 * S;
    for (const [si, szRaw] of [L.wallD * 0.5 + 0.24 * S, L.wallD * 0.5 + 0.60 * S].entries()) {
        const st = makeMesh(`candy_wafer_step_${si + 1}`, stepGeo, matWafer);
        st.position.set(L.doorX, deckTopY + 0.02 * S, Math.min(szRaw, maxStepZ));
        animGroup.add(st);
    }
    stepGeo.dispose();

    // 512px Peppermint Swirl Medallion Decal (reusable for lintel & lollipops)
    const swirlMat = makeCanvasDecal('mat_peppermint_swirl', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = '#FFF8F2';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        for (let k = 0; k < 6; k++) {
            const a0 = (k / 6) * Math.PI * 2;
            ctx2d.fillStyle = k % 2 === 0 ? '#E83F6F' : '#FF9BB3';
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            for (let s = 0; s <= 18; s++) {
                const t = s / 18;
                const ang = a0 + t * 1.15;
                ctx2d.lineTo(cx + Math.cos(ang) * rad * t, cy + Math.sin(ang) * rad * t);
            }
            for (let s = 18; s >= 0; s--) {
                const t = s / 18;
                const ang = a0 + 0.46 + t * 1.15;
                ctx2d.lineTo(cx + Math.cos(ang) * rad * t, cy + Math.sin(ang) * rad * t);
            }
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#FFF8F2';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.16, metalness: 0.06, clipCircle: true });

    const lintelDisc = makeMesh('candy_door_medallion_disc', makeLatheProfile([[0, -0.03 * S], [0.22 * S, -0.03 * S], [0.22 * S, 0.03 * S], [0, 0.03 * S]], 16), matFrosting);
    lintelDisc.position.set(L.doorX, wallBaseY + 1.50 * S, L.wallD * 0.5 + 0.15 * S);
    lintelDisc.rotation.x = Math.PI * 0.5;
    animGroup.add(lintelDisc);
    mountSurfaceDecal('candy_door_peppermint_decal', lintelDisc, swirlMat, [0.38 * S, 0.38 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    // 5. Four-Sided Recessed Glowing Sugar-Glass Windows (Front, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.98 * S, 0.10 * S, 0.24 * S, 0.03 * S, 1, 2.4);
    const winY = wallBaseY + 1.46 * S;
    const taperAtWin = 1 - (1 - wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 1.06 * S, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`candy_win_frame_${wi}`, winFrameGeo, matFrosting);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`candy_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`candy_win_sill_${wi}`, sillGeo, matCandy);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.45 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Back-wall peppermint rosette medallion for strong back_34 visual appeal
    const backDisc = makeMesh('candy_back_rosette_disc', makeLatheProfile([[0, -0.03 * S], [0.28 * S, -0.03 * S], [0.28 * S, 0.03 * S], [0, 0.03 * S]], 16), matFrosting);
    backDisc.position.set(-1.12 * S, wallBaseY + 1.46 * S, -(L.wallD * 0.5 * taperAtWin + 0.04 * S));
    backDisc.rotation.x = Math.PI * 0.5;
    animGroup.add(backDisc);
    mountSurfaceDecal('candy_back_rosette_decal', backDisc, swirlMat, [0.48 * S, 0.48 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    // 6. Cotton-Candy & Gumdrop Shrubs (Clamped Inside Plinth)
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.2, scaleY: 0.84, scaleZ: 1.1 });
    const clampX = (x, margin) => clamp(x, -(L.plinthW * 0.5 - margin), L.plinthW * 0.5 - margin, 0);
    const clampZ = (z, margin) => clamp(z, -(L.plinthD * 0.5 - margin), L.plinthD * 0.5 - margin, 0);

    for (const [bi, bx, bz, matB] of [
        [1, clampX(-L.wallW * 0.42, 0.42 * S), clampZ(L.wallD * 0.5 + 0.28 * S, 0.42 * S), matBush],
        [2, clampX(L.wallW * 0.38, 0.42 * S), clampZ(L.wallD * 0.5 + 0.26 * S, 0.42 * S), matBush],
        [3, clampX(-L.wallW * 0.36, 0.42 * S), clampZ(-(L.wallD * 0.5 + 0.26 * S), 0.42 * S), matPop]
    ]) {
        const bush = makeMesh(`candy_shrub_${bi}`, bushGeo, matB);
        bush.position.set(bx, deckTopY + 0.18 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Optional Hero Asymmetric Wafer Chimney, Marshmallow Smoke, Giant Lollipops & Candy Cane Lamp
    if (hasLollipopGarden) {
        // Asymmetric Wafer Chimney on right-rear roof slope
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('candy_wafer_chimney', makeRoundedBox(0.66 * S, chimH, 0.66 * S, 0.06 * S, 2, 2.45, 0.90), matWafer));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('candy_chimney_frosting_cap', makeRoundedBox(0.84 * S, 0.18 * S, 0.84 * S, 0.06 * S, 2, 2.4), matFrosting);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.02 * S, chimZ);
        animGroup.add(chimney, chimCap);

        // Marshmallow smoke puffs physically bridged onto chimney top (zero floating)
        const puff1 = makeMesh('candy_marshmallow_puff_1', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 }), matFrosting);
        puff1.position.set(chimX, wallBaseY + chimH + 0.24 * S, chimZ);
        const puff2 = makeMesh('candy_marshmallow_puff_2', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.1, scaleY: 0.88, scaleZ: 1.05 }), matFrosting);
        puff2.position.set(chimX + 0.14 * S, wallBaseY + chimH + 0.48 * S, chimZ - 0.05 * S);
        animGroup.add(puff1, puff2);

        // Twin Giant Swirl Lollipops planted cleanly within plinth footprint
        const stickGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.04 * S, 1.38 * S], [0, 1.38 * S]], 10);
        const lolliHeadGeo = makeLatheProfile([[0, -0.07 * S], [0.34 * S, -0.07 * S], [0.38 * S, -0.03 * S], [0.38 * S, 0.03 * S], [0.34 * S, 0.07 * S], [0, 0.07 * S]], 18);

        for (const [li, lxRaw, lzRaw, hScale, rotY] of [
            [1, -L.wallW * 0.5 - 0.24 * S, L.wallD * 0.34, 1.0, 0.25],
            [2, L.wallW * 0.5 + 0.24 * S, -L.wallD * 0.26, 0.86, -0.35]
        ]) {
            const lx = clampX(lxRaw, 0.42 * S);
            const lz = clampZ(lzRaw, 0.42 * S);
            const stick = makeMesh(`lollipop_stick_${li}`, stickGeo, matFrosting);
            stick.position.set(lx, deckTopY - 0.02 * S, lz);
            stick.scale.set(1, hScale, 1);
            const head = markNamedPart(makeMesh(`lollipop_head_${li}`, lolliHeadGeo, li === 1 ? matCandy : matPop));
            head.position.set(lx, deckTopY + 1.36 * S * hScale, lz);
            head.rotation.set(Math.PI * 0.5, 0, rotY);
            animGroup.add(stick, head);
            mountSurfaceDecal(`lollipop_swirl_decal_${li}`, head, swirlMat, [0.64 * S, 0.64 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });
        }
        stickGeo.dispose();
        lolliHeadGeo.dispose();

        // Candy-Cane Sugar Lantern Post on front-right plinth corner
        const lampX = clampX(L.wallW * 0.44, 0.36 * S);
        const lampZ = clampZ(L.wallD * 0.5 + 0.42 * S, 0.36 * S);
        const canePts = [
            [lampX, deckTopY - 0.02 * S, lampZ],
            [lampX, deckTopY + 0.72 * S, lampZ],
            [lampX, deckTopY + 1.48 * S, lampZ],
            [lampX - 0.06 * S, deckTopY + 1.72 * S, lampZ],
            [lampX - 0.22 * S, deckTopY + 1.76 * S, lampZ],
            [lampX - 0.30 * S, deckTopY + 1.62 * S, lampZ]
        ];
        const canePost = markNamedPart(makeMesh('candy_cane_lamp_post', makeTaperedTube(canePts, 0.055 * S, 18, 10), matCandy));
        animGroup.add(canePost);

        const lanternCap = makeMesh('candy_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.06 * S, 0.12 * S], [0, 0.12 * S]], 10), matBrass);
        lanternCap.position.set(lampX - 0.30 * S, deckTopY + 1.54 * S, lampZ);
        const lanternBulb = makeMesh('candy_lantern_bulb', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 }), matGlow, false);
        lanternBulb.position.set(lampX - 0.30 * S, deckTopY + 1.43 * S, lampZ);
        animGroup.add(lanternCap, lanternBulb);
    }
    gumGeo.dispose();

    // 8. Standard Building Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [L.doorX, deckTopY, L.wallD * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.32 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [1.06 * S, wallBaseY + 2.08 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_candy_house_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}