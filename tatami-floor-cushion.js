// Asset: tatami_floor_cushion | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese Tatami Mat & Tufted Zabuton Floor Cushion with optional Zaisu Backrest & Tea/Andon Caddy

export const meta = {
    id: 'tatami_floor_cushion',
    name: 'Tatami Floor Cushion',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_floor', 'surface_placement', 'cozy_interior'],
    sceneTags: ['tatami', 'zabuton', 'cushion', 'furniture', 'interior', 'japanese', 'seating', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'indigo_matcha', options: ['indigo_matcha', 'crimson_lacquer', 'sakura_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cushionSpan: { type: 'number', group: 'proportion', default: 0.88, min: 0.76, max: 1.04, step: 0.06 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasTeaCaddy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Indigo Tea Lounge', values: { colorway: 'indigo_matcha', accentColor: '', cushionSpan: 0.88, hasBackrest: true, hasTeaCaddy: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Zabuton', values: { colorway: 'sakura_linen', accentColor: '', cushionSpan: 0.76, hasBackrest: false, hasTeaCaddy: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Ryokan Seat', values: { colorway: 'crimson_lacquer', accentColor: '', cushionSpan: 1.04, hasBackrest: true, hasTeaCaddy: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Andon Glow', values: { colorway: 'indigo_matcha', accentColor: '#FF9E2C', cushionSpan: 0.88, hasBackrest: true, hasTeaCaddy: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Floor Tea Mat', values: { colorway: 'crimson_lacquer', accentColor: '#FFB84D', cushionSpan: 0.94, hasBackrest: false, hasTeaCaddy: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chabudai_low_table', 'shoji_folding_screen', 'andon_floor_lantern', 'ceramic_matcha_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['indigo_matcha', 'crimson_lacquer', 'sakura_linen'], 'indigo_matcha');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cushionSpan = clamp(options.cushionSpan, 0.76, 1.04, 0.88);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasTeaCaddy = options.hasTeaCaddy !== undefined ? Boolean(options.hasTeaCaddy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cushionSpan, hasBackrest, hasTeaCaddy, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        indigo_matcha: {
            tatami: '#A9AB6C', heri: '#273A54', cushion: '#34547A', piping: '#D4A24C',
            wood: '#7A4F2B', lacquer: '#2A2322', brass: '#D4A24C', ceramic: '#E8E3D5',
            tea: '#5A8F44', glow: '#FF9E2C'
        },
        crimson_lacquer: {
            tatami: '#B8AD72', heri: '#4A1F26', cushion: '#A8323E', piping: '#E0B45A',
            wood: '#5E3822', lacquer: '#6E1E24', brass: '#DEB152', ceramic: '#F2ECE1',
            tea: '#639648', glow: '#FFB042'
        },
        sakura_linen: {
            tatami: '#C2BA86', heri: '#586B5E', cushion: '#D99BA5', piping: '#FFF3E0',
            wood: '#B68A5C', lacquer: '#473A34', brass: '#D6B268', ceramic: '#FAF5EC',
            tea: '#6AA352', glow: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.indigo_matcha;
    const glowHex = resolveHex(accentColor, pal.glow);

    const matW = (hasTeaCaddy ? cushionSpan + 0.24 : cushionSpan) * S;
    const matD = cushionSpan * S;
    const footH = 0.020 * S;
    const plinthH = 0.032 * S;
    const plinthTopY = footH - 0.008 * S + plinthH;
    const matH = 0.046 * S;
    const matTopY = plinthTopY - 0.010 * S + matH;
    const heriW = 0.056 * S;
    const cushW = (cushionSpan * 0.68) * S;
    const cushD = (cushionSpan * 0.68) * S;
    const cushH = 0.135 * S;
    const cushX = hasTeaCaddy ? -0.105 * S : 0;
    const cushZ = hasBackrest ? 0.035 * S : 0;
    const cushCenterY = matTopY - 0.010 * S + cushH * 0.5;
    const cushTopY = matTopY - 0.010 * S + cushH;
    const caddyX = matW * 0.5 - heriW - 0.135 * S;
    const caddyZ = 0.02 * S;

    const L = strictLayout({
        S, matW, matD, footH, plinthH, plinthTopY, matH, matTopY, heriW,
        cushW, cushD, cushH, cushX, cushZ, cushCenterY, cushTopY,
        caddyX, caddyZ,
        rTuft: 0.042 * S, rPiping: 0.011 * S, rTassel: 0.018 * S, rCup: 0.036 * S,
        backH: 0.43 * S, backZ: cushZ - cushD * 0.5 + 0.025 * S,
        smoothness: clamp(roleProfile.smoothness, 2.15, 2.55, 2.28)
    });

    const matTatami = makeMat('mat_tatami_weave', 'primary_surface', {
        color: pal.tatami, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matHeri = makeMat('mat_heri_trim', 'secondary_trim', {
        color: pal.heri, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matCushion = makeMat('mat_cushion_cloth', 'cloth_accent', {
        color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_cushion_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.66, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_frame_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matLacquer = makeMat('mat_lacquer_tray', 'secondary_trim', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.06
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_ceramic_cup', 'primary_surface', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.08
    });
    const matTea = makeMat('mat_matcha_tea', 'glass_clear', {
        color: pal.tea, roughness: 0.12, metalness: 0.06
    });
    const matGlow = makeMat('mat_andon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tuft_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = pal.heri;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.piping;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rad * 0.34, cy + Math.sin(ang) * rad * 0.34, rad * 0.24, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = pal.piping;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.48, metalness: 0.18 });

    const matSealDecal = makeCanvasDecal('mat_rear_seal_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241B16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8C67A';
        ctx.font = 'bold 46px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TATAMI STUDIO', w * 0.5, h * 0.5, w - 56);
    }, { width: 512, height: 160, transparent: false, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.indigo_matcha;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tatami_weave) matByName.mat_tatami_weave.color.set(p.tatami);
        if (matByName.mat_heri_trim) matByName.mat_heri_trim.color.set(p.heri);
        if (matByName.mat_cushion_cloth) matByName.mat_cushion_cloth.color.set(p.cushion);
        if (matByName.mat_cushion_piping) matByName.mat_cushion_piping.color.set(p.piping);
        if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
        if (matByName.mat_lacquer_tray) matByName.mat_lacquer_tray.color.set(p.lacquer);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_ceramic_cup) matByName.mat_ceramic_cup.color.set(p.ceramic);
        if (matByName.mat_matcha_tea) matByName.mat_matcha_tea.color.set(p.tea);
        if (matByName.mat_andon_glow) {
            matByName.mat_andon_glow.color.set(g);
            setDayEmissive(matByName.mat_andon_glow, g, 0.20);
            setNightEmissive(matByName.mat_andon_glow, g, 1.45);
        }
    });

    // 1. Primary Base: Floor Feet, Wood Plinth, Tatami Rush Core, Brocade Heri Borders & Corner Caps
    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, L.footH * 0.55], [0.024 * S, L.footH], [0, L.footH]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`tatami_foot_${tag}`, footGeo, matLacquer);
            foot.position.set(sx * (L.matW * 0.5 - 0.095 * S), 0, sz * (L.matD * 0.5 - 0.095 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'tatami_wood_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.matW - 0.036 * S, L.plinthH, L.matD - 0.036 * S, 0.010 * S, 2, 2.45)),
        matWood
    ));
    plinth.position.set(0, L.plinthTopY - L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tatamiCore = markNamedPart(makeMesh(
        'tatami_mat_core',
        makeRoundedBox(L.matW - L.heriW * 1.6, L.matH, L.matD - L.heriW * 1.6, 0.012 * S, 2, 2.4),
        matTatami
    ));
    tatamiCore.position.set(0, L.matTopY - L.matH * 0.5, 0);
    animGroup.add(tatamiCore);

    const heriH = L.matH + 0.006 * S;
    const heriY = L.matTopY - L.matH * 0.5 + 0.001 * S;
    const heriFBGeo = makeRoundedBox(L.matW, heriH, L.heriW, 0.008 * S, 2, 2.45);
    const heriLRGeo = makeRoundedBox(L.heriW, heriH, L.matD - L.heriW * 2 - 0.006 * S, 0.008 * S, 2, 2.45);
    const heriF = markNamedPart(makeMesh('tatami_heri_f', heriFBGeo, matHeri));
    heriF.position.set(0, heriY, L.matD * 0.5 - L.heriW * 0.5);
    const heriB = markNamedPart(makeMesh('tatami_heri_b', heriFBGeo, matHeri));
    heriB.position.set(0, heriY, -L.matD * 0.5 + L.heriW * 0.5);
    const heriL = markNamedPart(makeMesh('tatami_heri_l', heriLRGeo, matHeri));
    heriL.position.set(L.matW * 0.5 - L.heriW * 0.5, heriY, 0);
    const heriR = markNamedPart(makeMesh('tatami_heri_r', heriLRGeo, matHeri));
    heriR.position.set(-L.matW * 0.5 + L.heriW * 0.5, heriY, 0);
    animGroup.add(heriF, heriB, heriL, heriR);
    heriFBGeo.dispose(); heriLRGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heriW + 0.008 * S, heriH + 0.008 * S, L.heriW + 0.008 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cap = makeMesh(`tatami_corner_cap_${tag}`, capGeo, matBrass);
            cap.position.set(sx * (L.matW * 0.5 - L.heriW * 0.5 + 0.002 * S), heriY, sz * (L.matD * 0.5 - L.heriW * 0.5 + 0.002 * S));
            animGroup.add(cap);
        }
    }
    capGeo.dispose();

    // Rear Artisan Maker's Plaque on -Z Plinth for Back-3/4 Polish
    const rearPlaque = markNamedPart(makeMesh(
        'tatami_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(rearPlaque, plinth, '-z', 0.003 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('tatami_rear_seal_decal', rearPlaque, matSealDecal, [0.145 * S, 0.019 * S], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Plump Tufted Zabuton Floor Cushion, Perimeter Piping, Center Tuft & 4 Corner Tassels
    const cushion = markNamedPart(makeMesh(
        'zabuton_cushion_main',
        makeRoundedBox(L.cushW, L.cushH, L.cushD, 0.056 * S, 3, L.smoothness),
        matCushion
    ));
    cushion.position.set(L.cushX, L.cushCenterY, L.cushZ);
    animGroup.add(cushion);

    const pRx = L.cushW * 0.5 - 0.006 * S;
    const pRz = L.cushD * 0.5 - 0.006 * S;
    const pCut = 0.055 * S;
    const pipingPts = [
        [L.cushX - pRx + pCut, L.cushCenterY, L.cushZ + pRz],
        [L.cushX + pRx - pCut, L.cushCenterY, L.cushZ + pRz],
        [L.cushX + pRx, L.cushCenterY, L.cushZ + pRz - pCut],
        [L.cushX + pRx, L.cushCenterY, L.cushZ - pRz + pCut],
        [L.cushX + pRx - pCut, L.cushCenterY, L.cushZ - pRz],
        [L.cushX - pRx + pCut, L.cushCenterY, L.cushZ - pRz],
        [L.cushX - pRx, L.cushCenterY, L.cushZ - pRz + pCut],
        [L.cushX - pRx, L.cushCenterY, L.cushZ + pRz - pCut]
    ];
    const piping = markNamedPart(makeMesh(
        'zabuton_seam_piping',
        makeTaperedTube(pipingPts, L.rPiping, 32, 8, { closed: true }),
        matPiping
    ));
    animGroup.add(piping);

    const tuftRingGeo = makeLatheProfile([
        [0, 0], [L.rTuft * 1.24, 0], [L.rTuft * 1.28, 0.008 * S], [L.rTuft * 1.12, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const tuftRing = makeMesh('zabuton_tuft_ring', tuftRingGeo, matBrass);
    tuftRing.position.set(L.cushX, L.cushTopY - 0.008 * S, L.cushZ);
    animGroup.add(tuftRing);
    tuftRingGeo.dispose();

    const tuftCapGeo = makeLatheProfile([
        [0, 0], [L.rTuft, 0], [L.rTuft * 1.04, 0.010 * S], [L.rTuft * 0.94, 0.018 * S], [0, 0.019 * S]
    ], 16);
    const tuftCap = markNamedPart(makeMesh('zabuton_tuft_cap', tuftCapGeo, matPiping));
    tuftCap.position.set(L.cushX, L.cushTopY - 0.004 * S, L.cushZ);
    animGroup.add(tuftCap);
    tuftCapGeo.dispose();

    mountSurfaceDecal('zabuton_crest_decal', tuftCap, matCrestDecal, [L.rTuft * 1.72, L.rTuft * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: animGroup
    });

    const beadGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0.004 * S], [0.013 * S, 0.010 * S], [0.011 * S, 0.016 * S], [0, 0.020 * S]
    ], 10);
    const skirtGeo = makeLatheProfile([
        [0, 0], [L.rTassel * 0.55, 0], [L.rTassel, 0.022 * S], [L.rTassel * 1.12, 0.044 * S], [0, 0.048 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pA = [L.cushX + sx * (L.cushW * 0.45), L.cushCenterY, L.cushZ + sz * (L.cushD * 0.45)];
            const jitterX = (rand() - 0.5) * 0.012 * S;
            const jitterZ = (rand() - 0.5) * 0.012 * S;
            const pB = [
                L.cushX + sx * (L.cushW * 0.525) + jitterX,
                L.matTopY + 0.014 * S,
                L.cushZ + sz * (L.cushD * 0.525) + jitterZ
            ];
            makeStrutBetween(`zabuton_tassel_cord_${tag}`, pA, pB, 0.006 * S, matPiping, {
                parent: animGroup, embed: 0.012 * S, radialSeg: 6
            });
            const yaw = Math.atan2(sx, sz) + (rand() - 0.5) * 0.14;
            const bead = makeMesh(`zabuton_tassel_bead_${tag}`, beadGeo, matBrass);
            bead.position.set(pB[0], pB[1], pB[2]);
            bead.rotation.set(Math.PI * 0.5, 0, -yaw);
            const skirt = markNamedPart(makeMesh(`zabuton_tassel_skirt_${tag}`, skirtGeo, matPiping));
            skirt.position.set(pB[0] + sx * 0.014 * S, L.matTopY + 0.014 * S, pB[2] + sz * 0.014 * S);
            skirt.rotation.set(Math.PI * 0.5, 0, -yaw);
            animGroup.add(bead, skirt);
        }
    }
    beadGeo.dispose(); skirtGeo.dispose();

    // 3. Optional Bentwood Zaisu Backrest (Structure Knob)
    if (hasBackrest) {
        const railHalfW = L.cushW * 0.36;
        const baseY = L.matTopY - 0.012 * S;
        const topY = L.matTopY + L.backH;
        const topZ = L.backZ - 0.11 * S;
        const midZ = L.backZ - 0.045 * S;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const rx = L.cushX + sx * railHalfW;
            const railPts = [
                [rx, baseY + 0.016 * S, L.cushZ + L.cushD * 0.24],
                [rx, baseY + 0.018 * S, L.backZ + 0.03 * S],
                [rx, L.cushCenterY + 0.02 * S, L.backZ - 0.015 * S],
                [rx, L.matTopY + L.backH * 0.54, midZ],
                [rx, topY, topZ]
            ];
            const rail = markNamedPart(makeMesh(
                `zaisu_side_rail_${tag}`,
                makeTaperedTube(railPts, [0.018 * S, 0.020 * S, 0.021 * S, 0.019 * S, 0.017 * S], 20, 8, { profile: 'rect', aspect: 0.72 }),
                matWood
            ));
            animGroup.add(rail);

            const bracket = makeMesh(
                `zaisu_corner_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.046 * S, 0.006 * S, 1, 2.5)),
                matBrass
            );
            bracket.position.set(rx, L.matTopY + 0.036 * S, L.backZ - 0.012 * S);
            animGroup.add(bracket);
        }

        const crestRail = markNamedPart(makeMesh(
            'zaisu_crest_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(railHalfW * 2 + 0.075 * S, 0.068 * S, 0.034 * S, 0.012 * S, 2, 2.4)),
            matWood
        ));
        crestRail.position.set(L.cushX, topY - 0.016 * S, topZ + 0.004 * S);
        crestRail.rotation.x = -0.22;
        animGroup.add(crestRail);

        const lowerRail = makeMesh(
            'zaisu_lower_rail',
            makeRoundedBox(railHalfW * 2 + 0.01 * S, 0.042 * S, 0.028 * S, 0.008 * S, 2, 2.45),
            matWood
        );
        lowerRail.position.set(L.cushX, L.cushTopY + 0.035 * S, L.backZ - 0.032 * S);
        lowerRail.rotation.x = -0.22;
        animGroup.add(lowerRail);

        const rearBrace = makeMesh(
            'zaisu_rear_brace',
            makeRoundedBox(railHalfW * 2 + 0.01 * S, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.5),
            matLacquer
        );
        rearBrace.position.set(L.cushX, L.matTopY + 0.042 * S, L.backZ - 0.014 * S);
        animGroup.add(rearBrace);

        for (let i = -1; i <= 1; i++) {
            const sx = L.cushX + i * (railHalfW * 0.56);
            makeStrutBetween(
                `zaisu_back_slat_${i + 2}`,
                [sx, L.cushTopY + 0.030 * S, L.backZ - 0.030 * S],
                [sx, topY - 0.018 * S, topZ + 0.004 * S],
                0.013 * S, matWood, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
            );
        }

        const backPad = markNamedPart(makeMesh(
            'zaisu_lumbar_pad',
            makeRoundedBox(railHalfW * 1.62, 0.145 * S, 0.048 * S, 0.020 * S, 2, 2.2),
            matCushion
        ));
        backPad.position.set(L.cushX, L.matTopY + L.backH * 0.62, midZ + 0.022 * S);
        backPad.rotation.x = -0.22;
        animGroup.add(backPad);
    }

    // 4. Optional Side Tea Tray & Miniature Andon Floor Lantern (Structure Knob + Night Accent)
    if (hasTeaCaddy) {
        const trayH = 0.026 * S;
        const trayY = L.matTopY - 0.006 * S + trayH * 0.5;
        const trayTopY = L.matTopY - 0.006 * S + trayH - 0.015 * S;
        const tray = markNamedPart(makeMesh(
            'tea_lacquer_tray',
            makeRecessedPanel(0.21 * S, trayH, 0.34 * S, 0.015 * S, 0.015 * S, 0.004 * S, { upAxis: '+y' }),
            matLacquer
        ));
        tray.position.set(L.caddyX, trayY, L.caddyZ);
        tray.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(tray);

        // Ceramic Matcha Teacup & Saucer (Front Half of Tray)
        const cupX = L.caddyX;
        const cupZ = L.caddyZ + 0.075 * S;
        const saucerGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.050 * S, 0.008 * S], [0.046 * S, 0.012 * S], [0, 0.009 * S]
        ], 14);
        const saucer = makeMesh('tea_cup_saucer', saucerGeo, matWood);
        saucer.position.set(cupX, trayTopY - 0.002 * S, cupZ);
        animGroup.add(saucer);
        saucerGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.64, 0], [L.rCup * 0.96, 0.022 * S], [L.rCup, 0.056 * S],
            [L.rCup * 0.86, 0.058 * S], [L.rCup * 0.80, 0.042 * S], [0, 0.042 * S]
        ], 14);
        const cup = markNamedPart(makeMesh('tea_matcha_cup', cupGeo, matCeramic));
        cup.position.set(cupX, trayTopY + 0.005 * S, cupZ);
        animGroup.add(cup);
        cupGeo.dispose();

        const liquidGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.82, 0], [L.rCup * 0.82, 0.008 * S], [0, 0.008 * S]
        ], 12);
        const liquid = makeMesh('tea_matcha_liquid', liquidGeo, matTea);
        liquid.position.set(cupX, trayTopY + 0.044 * S, cupZ);
        animGroup.add(liquid);
        liquidGeo.dispose();

        // Miniature Traditional Andon Lantern (Rear Half of Tray)
        const lanX = L.caddyX;
        const lanZ = L.caddyZ - 0.072 * S;
        const lanW = 0.115 * S;
        const lanH = 0.185 * S;
        const lanBase = makeMesh('andon_lantern_base', makeRoundedBox(lanW, 0.020 * S, lanW, 0.005 * S, 1, 2.5), matWood);
        lanBase.position.set(lanX, trayTopY + 0.008 * S, lanZ);
        const lanTop = makeMesh('andon_lantern_cap', makeRoundedBox(lanW + 0.008 * S, 0.018 * S, lanW + 0.008 * S, 0.005 * S, 1, 2.5), matWood);
        lanTop.position.set(lanX, trayTopY + lanH + 0.008 * S, lanZ);
        const lanCore = markNamedPart(makeMesh(
            'andon_shoji_core',
            makeRoundedBox(lanW * 0.72, lanH - 0.012 * S, lanW * 0.72, 0.008 * S, 1, 2.4),
            matGlow, false
        ));
        lanCore.position.set(lanX, trayTopY + lanH * 0.5 + 0.008 * S, lanZ);
        const lanFinial = makeMesh(
            'andon_brass_finial',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        lanFinial.position.set(lanX, trayTopY + lanH + 0.022 * S, lanZ);
        animGroup.add(lanBase, lanTop, lanCore, lanFinial);

        const postOff = lanW * 0.42;
        let pIdx = 0;
        for (const px of [-1, 1]) {
            for (const pz of [-1, 1]) {
                pIdx++;
                makeStrutBetween(
                    `andon_frame_post_${pIdx}`,
                    [lanX + px * postOff, trayTopY + 0.008 * S, lanZ + pz * postOff],
                    [lanX + px * postOff, trayTopY + lanH + 0.008 * S, lanZ + pz * postOff],
                    0.007 * S, matWood, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
                );
            }
        }
    }

    // 5. Standard Furniture Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [L.cushX, L.cushTopY, L.cushZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tabletop_center', animGroup, [L.caddyX, L.matTopY + (hasTeaCaddy ? 0.016 * S : 0), L.caddyZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_tatami_cushion', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}