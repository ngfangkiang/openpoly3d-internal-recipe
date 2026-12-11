// Asset: straw_mattress_pallet | Pack: interior | OpenPoly3D V1.0 Recipe
// Rustic slatted timber pallet bed with tufted burlap straw mattress, bolster pillow, draped blanket, and optional iron bedside lantern.
// Archetype: #10 ergonomic_furniture | Rig: static_diorama | Shading: hybrid

export const meta = {
    id: 'straw_mattress_pallet',
    name: 'Straw Mattress Pallet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_pallet', 'seating_lounge', 'surface_placement'],
    sceneTags: ['bed', 'mattress', 'straw', 'pallet', 'furniture', 'interior', 'rustic', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rustic_burlap', options: ['rustic_burlap', 'tavern_wool', 'monastery_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedWidth: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.10 },
        hasBlanketAndPillow: { type: 'boolean', group: 'structure', default: true },
        hasBedsideLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rustic Cottage Pallet', values: { colorway: 'rustic_burlap', accentColor: '', bedWidth: 1.05, hasBlanketAndPillow: true, hasBedsideLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Straw Cot', values: { colorway: 'monastery_linen', accentColor: '', bedWidth: 0.85, hasBlanketAndPillow: false, hasBedsideLantern: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Tavern Bunk', values: { colorway: 'tavern_wool', accentColor: '', bedWidth: 1.35, hasBlanketAndPillow: true, hasBedsideLantern: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Rest', values: { colorway: 'rustic_burlap', accentColor: '#FF9E2C', bedWidth: 1.05, hasBlanketAndPillow: true, hasBedsideLantern: true, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Wool Draped Pallet', values: { colorway: 'tavern_wool', accentColor: '#D4A24C', bedWidth: 1.15, hasBlanketAndPillow: true, hasBedsideLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rustic_wooden_chest', 'hearthside_stool', 'woven_laundry_basket', 'iron_candle_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rustic_burlap', 'tavern_wool', 'monastery_linen'], 'rustic_burlap');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedWidth = clamp(options.bedWidth, 0.85, 1.35, 1.05);
    const hasBlanketAndPillow = options.hasBlanketAndPillow !== undefined ? Boolean(options.hasBlanketAndPillow) : true;
    const hasBedsideLantern = options.hasBedsideLantern !== undefined ? Boolean(options.hasBedsideLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedWidth, hasBlanketAndPillow, hasBedsideLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rustic_burlap: {
            wood: '#8F6038', woodDark: '#674224', burlap: '#C6AA7E', straw: '#DEC06A',
            blanket: '#9E3B3E', blanketTrim: '#D4A24C', pillow: '#DDD0B6',
            iron: '#3A414A', brass: '#D4A24C', wax: '#F2E5C8', glow: '#FF9E2C'
        },
        tavern_wool: {
            wood: '#7A4E2B', woodDark: '#55351C', burlap: '#BFA074', straw: '#E2C26B',
            blanket: '#325E48', blanketTrim: '#C98A3A', pillow: '#E6D8BC',
            iron: '#363C44', brass: '#C89B42', wax: '#F4E8CC', glow: '#FFB03B'
        },
        monastery_linen: {
            wood: '#A97E52', woodDark: '#7C5936', burlap: '#D8CCB4', straw: '#DFC478',
            blanket: '#495D7A', blanketTrim: '#B8C4D0', pillow: '#EFE7D6',
            iron: '#454C56', brass: '#BFA46A', wax: '#F8F0DC', glow: '#FFD066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rustic_burlap;
    const glowHex = resolveHex(accentColor, pal.glow);

    const palletW = bedWidth * S;
    const palletL = 1.92 * S;
    const skidH = 0.044 * S;
    const blockH = 0.096 * S;
    const deckY = skidH + blockH;
    const plankThick = 0.032 * S;
    const deckTopY = deckY + plankThick;
    const mattressW = palletW - 0.07 * S;
    const mattressL = palletL - 0.14 * S;
    const mattressH = 0.255 * S;
    const mattressTopY = deckTopY + mattressH - 0.014 * S;

    const L = strictLayout({
        S, palletW, palletL, skidH, blockH, deckY, plankThick, deckTopY,
        mattressW, mattressL, mattressH, mattressTopY,
        headboardH: 0.34 * S,
        rPillow: 0.092 * S,
        pillowLen: mattressW * 0.78,
        crateW: 0.28 * S, crateH: 0.24 * S, crateD: 0.28 * S,
        rLantern: 0.068 * S, lanternH: 0.20 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.75, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_pallet_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matBurlap = makeMat('mat_mattress_burlap', 'primary_surface', {
        color: pal.burlap, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matStraw = makeMat('mat_straw_tufts', 'secondary_trim', {
        color: pal.straw, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBlanket = makeMat('mat_blanket_cloth', 'cloth_accent', {
        color: pal.blanket, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBlanketTrim = makeMat('mat_blanket_trim', 'cloth_accent', {
        color: pal.blanketTrim, roughness: 0.80, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_pillow_linen', 'cloth_accent', {
        color: pal.pillow, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_candle_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFE8F6', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_candle_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_burlap_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(-0.08);
        const pw = w * 0.72, ph = h * 0.66;
        ctx.fillStyle = '#A88A5E';
        ctx.strokeStyle = '#6E5332';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(-pw * 0.5, -ph * 0.5, pw, ph, 18);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(72, 50, 26, 0.32)';
        ctx.lineWidth = 3;
        for (let i = -pw * 0.44; i <= pw * 0.44; i += 16) {
            ctx.beginPath(); ctx.moveTo(i, -ph * 0.44); ctx.lineTo(i, ph * 0.44); ctx.stroke();
        }
        for (let j = -ph * 0.42; j <= ph * 0.42; j += 16) {
            ctx.beginPath(); ctx.moveTo(-pw * 0.44, j); ctx.lineTo(pw * 0.44, j); ctx.stroke();
        }
        ctx.strokeStyle = '#EFE2C6';
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 10]);
        ctx.strokeRect(-pw * 0.46, -ph * 0.45, pw * 0.92, ph * 0.90);
        ctx.restore();
    }, { size: 256, roughness: 0.90, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rustic_burlap;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
        if (matByName.mat_pallet_wood_dark) matByName.mat_pallet_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mattress_burlap) matByName.mat_mattress_burlap.color.set(p.burlap);
        if (matByName.mat_straw_tufts) matByName.mat_straw_tufts.color.set(p.straw);
        if (matByName.mat_blanket_cloth) matByName.mat_blanket_cloth.color.set(p.blanket);
        if (matByName.mat_blanket_trim) matByName.mat_blanket_trim.color.set(p.blanketTrim);
        if (matByName.mat_pillow_linen) matByName.mat_pillow_linen.color.set(p.pillow);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_candle_flame) {
            matByName.mat_candle_flame.color.set(g);
            setDayEmissive(matByName.mat_candle_flame, g, 0.45);
            setNightEmissive(matByName.mat_candle_flame, g, 1.85);
        }
    });

    // 1. Slatted Timber Pallet Base (3 longitudinal skids + 9 spacer blocks + 8 transverse deck planks)
    const skidXPositions = [-L.palletW * 0.42, 0, L.palletW * 0.42];
    const blockZPositions = [-L.palletL * 0.43, 0, L.palletL * 0.43];
    const skidW = 0.11 * S;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.skidH, L.palletL, 0.008 * S, 2, L.smoothness));
    for (const [idx, sx] of skidXPositions.entries()) {
        const skid = markNamedPart(makeMesh(`pallet_skid_${idx}`, skidGeo, matWoodDark));
        skid.position.set(sx, L.skidH * 0.5, 0);
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW * 0.96, L.blockH + 0.016 * S, 0.13 * S, 0.010 * S, 2, L.smoothness));
    for (const [ix, sx] of skidXPositions.entries()) {
        for (const [iz, sz] of blockZPositions.entries()) {
            const blk = makeMesh(`pallet_block_${ix}_${iz}`, blockGeo, matWoodDark);
            blk.position.set(sx, L.skidH + L.blockH * 0.5, sz);
            animGroup.add(blk);
        }
    }
    blockGeo.dispose();

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.042 * S, L.palletL - 0.03 * S, 0.006 * S, 1, 2.5));
    for (const [idx, sx] of [-L.palletW * 0.42, L.palletW * 0.42].entries()) {
        const str = makeMesh(`pallet_side_stringer_${idx}`, stringerGeo, matWood);
        str.position.set(sx, L.deckY - 0.016 * S, 0);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const plankCount = 8;
    const plankD = (L.palletL / plankCount) * 0.80;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.plankThick, plankD, 0.007 * S, 2, L.smoothness));
    for (let i = 0; i < plankCount; i++) {
        const t = (i + 0.5) / plankCount - 0.5;
        const pz = t * (L.palletL - plankD * 0.18);
        const plank = markNamedPart(makeMesh(`pallet_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark));
        plank.position.set(0, L.deckY + L.plankThick * 0.5 - 0.004 * S, pz);
        plank.rotation.y = (rand() - 0.5) * 0.014;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Forged Iron Corner Brackets & Rivets on all 4 pallet corners
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.056 * S, 0.085 * S, 0.006 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 6, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.palletW * 0.5 - 0.032 * S);
            const bz = sz * (L.palletL * 0.5 - 0.032 * S);
            const brk = makeMesh(`pallet_iron_bracket_${tag}`, bracketGeo, matIron);
            brk.position.set(bx, L.deckY - 0.006 * S, bz);
            animGroup.add(brk);
            const riv = makeMesh(`pallet_bracket_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(bx + sx * 0.042 * S, L.deckY - 0.006 * S, bz + sz * 0.018 * S);
            animGroup.add(riv);
        }
    }
    bracketGeo.dispose();

    // 2. Low Rustic Headboard Back-Stop Rail (-Z Head End — ensures rich Back 3/4 view)
    const headZ = -L.palletL * 0.5 + 0.048 * S;
    const headboardGroup = [];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.headboardH + L.blockH, 0.068 * S, 0.010 * S, 2, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`headboard_post_${tag}`, postGeo, matWoodDark));
        post.position.set(sgn * (L.palletW * 0.43), L.skidH + (L.headboardH + L.blockH) * 0.5, headZ);
        animGroup.add(post);
        headboardGroup.push(post);

        const cap = makeMesh(`headboard_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.026 * S, 0.082 * S, 0.008 * S, 1, 2.5)), matIron);
        cap.position.set(sgn * (L.palletW * 0.43), L.skidH + L.headboardH + L.blockH + 0.006 * S, headZ);
        animGroup.add(cap);
        headboardGroup.push(cap);
    }
    postGeo.dispose();

    for (const [idx, yFrac] of [0.36, 0.78].entries()) {
        const rail = markNamedPart(makeMesh(`headboard_rail_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.palletW - 0.04 * S, 0.086 * S, 0.036 * S, 0.009 * S, 2, L.smoothness)), idx === 0 ? matWoodDark : matWood));
        rail.position.set(0, L.deckTopY + L.headboardH * yFrac, headZ);
        animGroup.add(rail);
        headboardGroup.push(rail);
    }

    // Iron straps on the back (-Z) of the headboard rails
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.headboardH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`headboard_rear_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sgn * L.palletW * 0.24, L.deckTopY + L.headboardH * 0.56, headZ - 0.022 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    // 3. Plump Tufted Burlap Straw Mattress
    const mattressMesh = markNamedPart(makeMesh('straw_mattress_body', makeRoundedBox(L.mattressW, L.mattressH, L.mattressL, 0.095 * S, 3, 2.18), matBurlap));
    mattressMesh.position.set(0, L.deckTopY + L.mattressH * 0.5 - 0.014 * S, 0.025 * S);
    animGroup.add(mattressMesh);

    // Stitched burlap patch decal on top surface
    mountSurfaceDecal('mattress_mending_patch', mattressMesh, matPatchDecal, [0.24 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.18 * S, 0.16 * S]
    });

    // Equator stitched piping rim wrapping the mattress
    const rimPts = [];
    const rimSegs = 28;
    const rimRx = L.mattressW * 0.5 + 0.002 * S;
    const rimRz = L.mattressL * 0.5 + 0.002 * S;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const sq = 0.72;
        const rx = Math.sign(ca) * Math.pow(Math.abs(ca), sq) * rimRx;
        const rz = Math.sign(sa) * Math.pow(Math.abs(sa), sq) * rimRz;
        rimPts.push([rx, L.deckTopY + L.mattressH * 0.48 - 0.014 * S, 0.025 * S + rz]);
    }
    const pipingMesh = makeMesh('mattress_seam_piping', makeTaperedTube(rimPts, 0.011 * S, 28, 6, { closed: true }), matWoodDark);
    animGroup.add(pipingMesh);

    // 6 Tufted Button & Twine Cross-Stitches on top of mattress
    const rTuft = 0.020 * S;
    const tuftGeo = makeLatheProfile([[0, 0], [rTuft, 0.003 * S], [rTuft * 0.85, 0.012 * S], [0, 0.014 * S]], 8);
    const twineGeo = makeRoundedBox(0.056 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (const [ix, tx] of [-L.mattressW * 0.24, L.mattressW * 0.24].entries()) {
        for (const [iz, tz] of [-L.mattressL * 0.26, 0.02 * S, L.mattressL * 0.28].entries()) {
            const tuft = makeMesh(`mattress_tuft_${ix}_${iz}`, tuftGeo, matWoodDark);
            tuft.position.set(tx, L.mattressTopY - 0.003 * S, tz);
            animGroup.add(tuft);
            const twA = makeMesh(`mattress_twine_a_${ix}_${iz}`, twineGeo, matStraw);
            twA.position.set(tx, L.mattressTopY + 0.006 * S, tz);
            twA.rotation.y = Math.PI * 0.25;
            const twB = makeMesh(`mattress_twine_b_${ix}_${iz}`, twineGeo, matStraw);
            twB.position.set(tx, L.mattressTopY + 0.008 * S, tz);
            twB.rotation.y = -Math.PI * 0.25;
            animGroup.add(twA, twB);
        }
    }
    tuftGeo.dispose(); twineGeo.dispose();

    // Protruding Golden Straw Wisps peeking from mattress seams & pallet slats
    const strawAnchors = [
        [-L.mattressW * 0.48, L.deckTopY + 0.03 * S, 0.64 * S, -1, 0.4],
        [L.mattressW * 0.48, L.deckTopY + 0.04 * S, 0.48 * S, 1, 0.3],
        [-L.mattressW * 0.47, L.deckTopY + 0.03 * S, -0.18 * S, -1, -0.2],
        [L.mattressW * 0.47, L.deckTopY + 0.05 * S, -0.44 * S, 1, -0.35],
        [-L.mattressW * 0.22, L.deckTopY + 0.025 * S, L.mattressL * 0.49, -0.3, 1],
        [L.mattressW * 0.26, L.deckTopY + 0.035 * S, L.mattressL * 0.49, 0.35, 1],
        [L.mattressW * 0.44, L.deckTopY + 0.08 * S, 0.12 * S, 1, 0.15],
        [-L.mattressW * 0.44, L.deckTopY + 0.07 * S, 0.28 * S, -1, 0.2]
    ];
    for (const [idx, [ax, ay, az, dx, dz]] of strawAnchors.entries()) {
        for (let b = 0; b < 2; b++) {
            const spread = (b - 0.5) * 0.06 * S;
            const len = (0.11 + rand() * 0.06) * S;
            const pts = [
                [ax - dx * 0.04 * S, ay, az - dz * 0.04 * S],
                [ax + dx * len * 0.55 + spread, ay - 0.008 * S, az + dz * len * 0.55 - spread * 0.5],
                [ax + dx * len + spread * 1.4, ay - 0.026 * S, az + dz * len - spread * 0.8]
            ];
            const wisp = makeMesh(`straw_wisp_${idx}_${b}`, makeTaperedTube(pts, [0.012 * S, 0.009 * S, 0.003 * S], 6, 5), matStraw);
            animGroup.add(wisp);
        }
    }

    // 4. Optional Bolster Pillow & Folded Foot Blanket
    if (hasBlanketAndPillow) {
        const pillowZ = -L.mattressL * 0.33;
        const pillowY = L.mattressTopY + L.rPillow * 0.72;
        const halfP = L.pillowLen * 0.5;
        const pillowProfile = [
            [0, -halfP - 0.055 * S],
            [L.rPillow * 0.44, -halfP - 0.048 * S],
            [L.rPillow * 0.26, -halfP],
            [L.rPillow * 0.86, -halfP + 0.05 * S],
            [L.rPillow, 0],
            [L.rPillow * 0.86, halfP - 0.05 * S],
            [L.rPillow * 0.26, halfP],
            [L.rPillow * 0.44, halfP + 0.048 * S],
            [0, halfP + 0.055 * S]
        ];
        const pillowMesh = markNamedPart(makeMesh('bolster_pillow', makeLatheProfile(pillowProfile, 14, [1.0, 1.0, 1.18]), matPillow));
        pillowMesh.rotation.z = Math.PI * 0.5;
        pillowMesh.rotation.y = 0.04;
        pillowMesh.position.set(0, pillowY, pillowZ);
        animGroup.add(pillowMesh);

        const cinchGeo = new THREE.TorusGeometry(L.rPillow * 0.29, 0.010 * S, 6, 12);
        for (const sgn of [-1, 1]) {
            const cinch = makeMesh(`pillow_tie_${sgn > 0 ? 'l' : 'r'}`, cinchGeo, matBlanketTrim);
            cinch.rotation.y = Math.PI * 0.5;
            cinch.position.set(sgn * halfP, pillowY, pillowZ);
            animGroup.add(cinch);
        }
        cinchGeo.dispose();

        // Folded blanket draped over the foot (+Z) of the mattress
        const blankW = L.mattressW + 0.042 * S;
        const blankL = L.mattressL * 0.34;
        const blankThick = 0.044 * S;
        const blankZ = L.mattressL * 0.31;
        const blankTop = markNamedPart(makeMesh('folded_blanket_top', makeRoundedBox(blankW, blankThick, blankL, 0.020 * S, 2, 2.2), matBlanket));
        blankTop.position.set(0, L.mattressTopY + blankThick * 0.32, blankZ);
        animGroup.add(blankTop);

        const stripeGeo = makeRoundedBox(blankW + 0.008 * S, 0.010 * S, 0.048 * S, 0.004 * S, 1, 2.5);
        for (const [idx, sz] of [blankZ - blankL * 0.34, blankZ + blankL * 0.30].entries()) {
            const stripe = makeMesh(`blanket_trim_stripe_${idx}`, stripeGeo, matBlanketTrim);
            stripe.position.set(0, L.mattressTopY + blankThick * 0.80, sz);
            animGroup.add(stripe);
        }
        stripeGeo.dispose();

        const flapH = L.mattressH * 0.84;
        const flapGeo = makeRoundedBox(0.034 * S, flapH, blankL - 0.02 * S, 0.014 * S, 2, 2.2);
        for (const sgn of [-1, 1]) {
            const flap = makeMesh(`blanket_side_flap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matBlanket);
            flap.position.set(sgn * (blankW * 0.5 - 0.010 * S), L.mattressTopY - flapH * 0.42, blankZ);
            flap.rotation.z = sgn * 0.06;
            animGroup.add(flap);
        }
        flapGeo.dispose();

        const frontFlap = makeMesh('blanket_foot_flap', makeRoundedBox(blankW - 0.02 * S, L.mattressH * 0.62, 0.032 * S, 0.012 * S, 2, 2.2), matBlanket);
        frontFlap.position.set(0, L.mattressTopY - L.mattressH * 0.24, blankZ + blankL * 0.5 - 0.008 * S);
        frontFlap.rotation.x = -0.07;
        animGroup.add(frontFlap);
    }

    // 5. Optional Bedside Timber Crate & Iron Candle Lantern
    if (hasBedsideLantern) {
        const cx = L.palletW * 0.5 + L.crateW * 0.5 + 0.05 * S;
        const cz = -L.palletL * 0.34;
        const crateMesh = markNamedPart(makeMesh('bedside_crate_base', bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.012 * S, 2, L.smoothness)), matWood));
        crateMesh.position.set(cx, L.crateH * 0.5, cz);
        animGroup.add(crateMesh);

        // Cleat bridging crate to pallet skid (zero floating gap)
        makeStrutBetween('bedside_crate_cleat', [L.palletW * 0.42, L.skidH * 0.6, cz], [cx, L.skidH * 0.6, cz], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });

        const crateBand = makeMesh('bedside_crate_band', bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.012 * S, 0.024 * S, L.crateD + 0.012 * S, 0.005 * S, 1, 2.5)), matIron);
        crateBand.position.set(cx, L.crateH * 0.78, cz);
        animGroup.add(crateBand);

        // Sculpted Iron Candle Lantern
        const ly = L.crateH - 0.004 * S;
        const lanBase = markNamedPart(makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(L.rLantern * 2.1, 0.028 * S, L.rLantern * 2.1, 0.008 * S, 2, 2.4)), matIron));
        lanBase.position.set(cx, ly + 0.014 * S, cz);
        animGroup.add(lanBase);

        const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.74, L.lanternH * 0.68, 12, 1, true);
        const lanGlass = makeMesh('lantern_glass_sleeve', glassGeo, matGlass, false);
        lanGlass.position.set(cx, ly + 0.024 * S + L.lanternH * 0.34, cz);
        animGroup.add(lanGlass);

        const candleGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.072 * S], [0.016 * S, 0.076 * S], [0, 0.070 * S]], 10);
        const candle = makeMesh('lantern_tallow_candle', candleGeo, matWax);
        candle.position.set(cx, ly + 0.024 * S, cz);
        animGroup.add(candle);
        candleGeo.dispose();

        const flameGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.034 * S], [0, 0.048 * S]], 8);
        const flame = markNamedPart(makeMesh('lantern_candle_flame', flameGeo, matGlow, false));
        flame.position.set(cx, ly + 0.094 * S, cz);
        animGroup.add(flame);
        flameGeo.dispose();

        const capY = ly + 0.024 * S + L.lanternH * 0.68;
        const capGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 0.92, 0.028 * S], [L.rLantern * 0.42, 0.068 * S], [L.rLantern * 0.32, 0.088 * S], [0, 0.092 * S]], 12);
        const lanCap = markNamedPart(makeMesh('lantern_brass_hood', capGeo, matBrass));
        lanCap.position.set(cx, capY, cz);
        animGroup.add(lanCap);
        capGeo.dispose();

        const rRing = 0.026 * S;
        const ring = makeMesh('lantern_carry_ring', new THREE.TorusGeometry(rRing, 0.005 * S, 6, 12), matIron);
        ring.position.set(cx, capY + 0.106 * S, cz);
        animGroup.add(ring);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = cx + sx * L.rLantern * 0.88;
                const pz = cz + sz * L.rLantern * 0.88;
                makeStrutBetween(`lantern_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [px, ly + 0.020 * S, pz], [px, capY + 0.010 * S, pz], 0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S });
            }
        }
    }

    rivetGeo.dispose();

    // 6. Standard Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.mattressTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_pallet_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headboardGroup, { name: 'col_pallet_headboard', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}