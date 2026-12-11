// Asset: tatami_mat | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese washitsu tatami mat with brocade heri borders, zabuton cushion, tea tray & corner andon lantern.

export const meta = {
    id: 'tatami_mat',
    name: 'Tatami Mat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_seating', 'surface_placement', 'tea_hospitality'],
    sceneTags: ['tatami', 'mat', 'japanese', 'washitsu', 'interior', 'furniture', 'zabuton', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fresh_igusa', options: ['fresh_igusa', 'aged_amber', 'indigo_ryokan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lengthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasZabuton: { type: 'boolean', group: 'structure', default: true },
        hasTeaSet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Igusa Washitsu', values: { colorway: 'fresh_igusa', accentColor: '', lengthSpan: 1.80, hasZabuton: true, hasTeaSet: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Tatami Mat', values: { colorway: 'aged_amber', accentColor: '', lengthSpan: 1.50, hasZabuton: false, hasTeaSet: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Ryokan Suite', values: { colorway: 'indigo_ryokan', accentColor: '', lengthSpan: 2.10, hasZabuton: true, hasTeaSet: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Tea', values: { colorway: 'fresh_igusa', accentColor: '#FF9E2C', lengthSpan: 1.80, hasZabuton: true, hasTeaSet: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Quiet Meditation Mat', values: { colorway: 'indigo_ryokan', accentColor: '#FFD27D', lengthSpan: 1.95, hasZabuton: true, hasTeaSet: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chabudai_low_table', 'shoji_sliding_screen', 'andon_floor_lantern', 'ceramic_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fresh_igusa', 'aged_amber', 'indigo_ryokan'], 'fresh_igusa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lengthSpan = clamp(options.lengthSpan, 1.50, 2.10, 1.80);
    const hasZabuton = options.hasZabuton !== undefined ? Boolean(options.hasZabuton) : true;
    const hasTeaSet = options.hasTeaSet !== undefined ? Boolean(options.hasTeaSet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lengthSpan, hasZabuton, hasTeaSet, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fresh_igusa: {
            rush: '#9AB066', rushDark: '#7C934B', heri: '#274B3C', brocade: '#D4A24C',
            wood: '#B88952', lacquer: '#4D231C', cushion: '#B83A44', tassel: '#D8A64A',
            iron: '#343A42', ceramic: '#EAE2D2', tea: '#688F3C', glow: '#FF9E2C'
        },
        aged_amber: {
            rush: '#C9A86A', rushDark: '#A8874B', heri: '#2A3952', brocade: '#D9AE59',
            wood: '#7A502C', lacquer: '#3B2218', cushion: '#3B7A57', tassel: '#E2B862',
            iron: '#2F343B', ceramic: '#F0E6D6', tea: '#759B43', glow: '#FFB347'
        },
        indigo_ryokan: {
            rush: '#D6C696', rushDark: '#B3A272', heri: '#243B6B', brocade: '#C8D2DC',
            wood: '#5C3D28', lacquer: '#2A1D1B', cushion: '#8E3046', tassel: '#D4A24C',
            iron: '#3A414A', ceramic: '#DCE4E8', tea: '#5B873A', glow: '#FFD27D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fresh_igusa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        matW: lengthSpan * S,
        matD: 0.92 * S,
        plinthH: 0.018 * S,
        coreH: 0.056 * S,
        matH: 0.070 * S,
        heriD: 0.056 * S,
        zabW: 0.56 * S,
        zabD: 0.56 * S,
        zabH: 0.115 * S,
        trayW: 0.46 * S,
        trayD: 0.34 * S,
        trayH: 0.036 * S,
        trayRecess: 0.018 * S,
        lanternW: 0.14 * S,
        lanternH: 0.24 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

    const matRush = makeMat('mat_tatami_rush', 'primary_surface', {
        color: pal.rush, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matRushEnd = makeMat('mat_tatami_end', 'secondary_trim', {
        color: pal.rushDark, roughness: 0.90, metalness: 0.01, microKind: 'woven_basket'
    });
    const matHeri = makeMat('mat_tatami_heri', 'cloth_accent', {
        color: pal.heri, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_tatami_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matLacquer = makeMat('mat_tatami_lacquer', 'secondary_trim', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.06
    });
    const matCushion = makeMat('mat_zabuton_cloth', 'cloth_accent', {
        color: pal.cushion, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_tatami_brass', 'metal_hardware', {
        color: pal.brocade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_teapot_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCeramic = makeMat('mat_teacup_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.06
    });
    const matTea = makeMat('mat_matcha_liquid', 'glass_clear', {
        color: pal.tea, roughness: 0.10, metalness: 0.08
    });
    const matGlow = makeMat('mat_andon_washi', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.46, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matIgusaDecal = makeCanvasDecal('mat_igusa_weave_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, 'rgba(255, 248, 220, 0.14)');
        grad.addColorStop(0.5, 'rgba(95, 115, 52, 0.05)');
        grad.addColorStop(1, 'rgba(55, 68, 30, 0.14)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        const reedCount = 64;
        for (let i = 0; i < reedCount; i++) {
            const x = (i / reedCount) * w;
            ctx.fillStyle = i % 2 === 0 ? 'rgba(42, 54, 24, 0.22)' : 'rgba(248, 240, 200, 0.16)';
            ctx.fillRect(x, 0, Math.max(1.5, w / (reedCount * 2.2)), h);
        }
        for (let j = 0; j < 28; j++) {
            const y = (j / 28) * h;
            ctx.fillStyle = 'rgba(45, 55, 25, 0.09)';
            ctx.fillRect(0, y, w, 1.5);
        }
        ctx.strokeStyle = 'rgba(52, 64, 30, 0.24)';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.02 });

    const matHeriDecal = makeCanvasDecal('mat_heri_brocade_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(218, 178, 92, 0.78)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.18);
        ctx.lineTo(w, h * 0.18);
        ctx.moveTo(0, h * 0.82);
        ctx.lineTo(w, h * 0.82);
        ctx.stroke();
        const step = 32;
        for (let x = step * 0.5; x < w; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, h * 0.24);
            ctx.lineTo(x + step * 0.42, h * 0.5);
            ctx.lineTo(x, h * 0.76);
            ctx.lineTo(x - step * 0.42, h * 0.5);
            ctx.closePath();
            ctx.stroke();
            ctx.fillStyle = 'rgba(232, 198, 118, 0.52)';
            ctx.beginPath();
            ctx.arc(x, h * 0.5, 3.2, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 64, roughness: 0.74, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fresh_igusa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tatami_rush) matByName.mat_tatami_rush.color.set(p.rush);
        if (matByName.mat_tatami_end) matByName.mat_tatami_end.color.set(p.rushDark);
        if (matByName.mat_tatami_heri) matByName.mat_tatami_heri.color.set(p.heri);
        if (matByName.mat_tatami_wood) matByName.mat_tatami_wood.color.set(p.wood);
        if (matByName.mat_tatami_lacquer) matByName.mat_tatami_lacquer.color.set(p.lacquer);
        if (matByName.mat_zabuton_cloth) matByName.mat_zabuton_cloth.color.set(p.cushion);
        if (matByName.mat_tatami_brass) matByName.mat_tatami_brass.color.set(p.brocade);
        if (matByName.mat_teapot_iron) matByName.mat_teapot_iron.color.set(p.iron);
        if (matByName.mat_teacup_ceramic) matByName.mat_teacup_ceramic.color.set(p.ceramic);
        if (matByName.mat_matcha_liquid) matByName.mat_matcha_liquid.color.set(p.tea);
        if (matByName.mat_andon_washi) {
            setDayEmissive(matByName.mat_andon_washi, g, 0.18);
            setNightEmissive(matByName.mat_andon_washi, g, 1.45);
        }
    });

    // ---- 1. Primary Base: Underside Moisture Plinth & Hinoki Battens ----
    const basePlinth = markNamedPart(makeMesh(
        'tatami_base_plinth',
        makeRoundedBox(L.matW - 0.04 * S, L.plinthH, L.matD - 0.04 * S, 0.006 * S, 2, 2.5),
        matWood
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const slatGeo = makeRoundedBox(0.055 * S, L.plinthH * 0.85, L.matD - 0.09 * S, 0.004 * S, 1, 2.5);
    const slatFrac = [-0.38, -0.13, 0.13, 0.38];
    for (let i = 0; i < slatFrac.length; i++) {
        const slat = makeMesh(`tatami_under_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(slatFrac[i] * L.matW, L.plinthH * 0.425, 0);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // ---- 2. Primary Body: Woven Igusa Rush Core ----
    const rushCore = markNamedPart(makeMesh(
        'tatami_rush_core',
        makeRoundedBox(L.matW, L.coreH, L.matD, 0.014 * S, 3, smooth),
        matRush
    ));
    rushCore.position.set(0, L.matH - L.coreH * 0.5, 0);
    animGroup.add(rushCore);

    mountSurfaceDecal(
        'tatami_igusa_decal',
        rushCore,
        matIgusaDecal,
        [L.matW - 0.09 * S, L.matD - L.heriD * 2 - 0.07 * S],
        { face: '+y', surfaceOffset: 0.005 * S }
    );

    // ---- 3. Secondary Borders: Brocade Heri Strips, Piping, Corner Folds & Reed End-Caps ----
    const heriH = L.coreH + 0.012 * S;
    const heriGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW + 0.014 * S, heriH, L.heriD, 0.008 * S, 2, 2.4));
    const heriZ = L.matD * 0.5 - L.heriD * 0.5 + 0.007 * S;
    const heriY = L.matH - L.coreH * 0.5;

    const heriFront = markNamedPart(makeMesh('tatami_heri_front', heriGeo, matHeri));
    heriFront.position.set(0, heriY, heriZ);
    const heriBack = markNamedPart(makeMesh('tatami_heri_back', heriGeo, matHeri));
    heriBack.position.set(0, heriY, -heriZ);
    animGroup.add(heriFront, heriBack);
    heriGeo.dispose();

    mountSurfaceDecal('tatami_heri_decal_f', heriFront, matHeriDecal, [L.matW - 0.08 * S, L.heriD * 0.68], { face: '+y', surfaceOffset: 0.0045 * S });
    mountSurfaceDecal('tatami_heri_decal_b', heriBack, matHeriDecal, [L.matW - 0.08 * S, L.heriD * 0.68], { face: '+y', surfaceOffset: 0.0045 * S });

    const rPiping = 0.0055 * S;
    const pipingY = L.matH + 0.004 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const pz = sgn * (L.matD * 0.5 - L.heriD + 0.006 * S);
        const pipeGeo = makeTaperedTube(
            [[-L.matW * 0.5, pipingY, pz], [0, pipingY, pz], [L.matW * 0.5, pipingY, pz]],
            rPiping, 12, 6
        );
        const pipe = makeMesh(`tatami_heri_piping_${tag}`, pipeGeo, matBrass);
        animGroup.add(pipe);
        pipeGeo.dispose();
    }

    const foldGeo = makeRoundedBox(0.044 * S, heriH + 0.008 * S, L.heriD + 0.012 * S, 0.007 * S, 2, 2.4);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
            const fx = sx * (L.matW * 0.5 - 0.012 * S);
            const fz = sz * (heriZ + 0.002 * S);
            const fold = makeMesh(`tatami_corner_fold_${tag}`, foldGeo, matHeri);
            fold.position.set(fx, heriY, fz);
            const clasp = makeMesh(`tatami_corner_clasp_${tag}`, claspGeo, matBrass);
            clasp.position.set(fx, L.matH + 0.010 * S, fz);
            animGroup.add(fold, clasp);
        }
    }
    foldGeo.dispose();
    claspGeo.dispose();

    const endCapD = L.matD - L.heriD * 2 - 0.020 * S;
    const endCapGeo = makeRoundedBox(0.018 * S, L.coreH - 0.016 * S, endCapD, 0.005 * S, 2, 2.5);
    const endBindGeo = makeRoundedBox(0.010 * S, L.coreH - 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ex = sx * (L.matW * 0.5 + 0.004 * S);
        const cap = markNamedPart(makeMesh(`tatami_end_cap_${tag}`, endCapGeo, matRushEnd));
        cap.position.set(ex, heriY, 0);
        animGroup.add(cap);
        for (const [bi, bz] of [-0.26 * endCapD, 0.26 * endCapD].entries()) {
            const bind = makeMesh(`tatami_end_bind_${tag}_${bi + 1}`, endBindGeo, matWood);
            bind.position.set(sx * (L.matW * 0.5 + 0.010 * S), heriY, bz);
            animGroup.add(bind);
        }
    }
    endCapGeo.dispose();
    endBindGeo.dispose();

    // ---- 4. Optional Structure: Plump Tufted Zabuton Floor Cushion ----
    const zabX = -L.matW * 0.22;
    const zabZ = 0.02 * S;
    if (hasZabuton) {
        const zabGroup = makeGroup('zabuton_group');
        zabGroup.position.set(zabX, L.matH - 0.008 * S, zabZ);
        zabGroup.rotation.y = 0.075;
        animGroup.add(zabGroup);

        const zabBody = markNamedPart(makeMesh(
            'zabuton_cushion',
            makeRoundedBox(L.zabW, L.zabH, L.zabD, 0.052 * S, 3, 2.15),
            matCushion
        ));
        zabBody.position.set(0, L.zabH * 0.5, 0);
        zabGroup.add(zabBody);

        const hw = L.zabW * 0.485;
        const hd = L.zabD * 0.485;
        const py = L.zabH * 0.5;
        const zabPipeGeo = makeTaperedTube(
            [[-hw, py, -hd], [hw, py, -hd], [hw, py, hd], [-hw, py, hd]],
            0.007 * S, 24, 6, { closed: true }
        );
        const zabPipe = makeMesh('zabuton_piping', zabPipeGeo, matBrass);
        zabGroup.add(zabPipe);
        zabPipeGeo.dispose();

        const tuftGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.004 * S], [0.022 * S, 0.014 * S], [0, 0.018 * S]
        ], 10);
        const tuftTop = makeMesh('zabuton_tuft_top', tuftGeo, matBrass);
        tuftTop.position.set(0, L.zabH - 0.005 * S, 0);
        zabGroup.add(tuftTop);
        tuftGeo.dispose();

        const rTassel = 0.016 * S;
        const tasselGeo = makeLatheProfile([
            [0, 0], [rTassel, 0.006 * S], [rTassel * 0.65, 0.036 * S], [rTassel * 0.9, 0.048 * S], [0, 0.056 * S]
        ], 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
                const tas = makeMesh(`zabuton_tassel_${tag}`, tasselGeo, matBrass);
                tas.position.set(sx * (L.zabW * 0.48), L.zabH * 0.42, sz * (L.zabD * 0.48));
                tas.rotation.set(sz * 0.85, 0, -sx * 0.85);
                zabGroup.add(tas);
            }
        }
        tasselGeo.dispose();
    }

    // ---- 5. Optional Structure: Lacquered Tea Tray, Cast-Iron Teapot, Cups & Corner Andon Lantern ----
    const trayX = L.matW * 0.18;
    const trayZ = 0.06 * S;
    if (hasTeaSet) {
        const teaGroup = makeGroup('tea_service_group');
        teaGroup.position.set(trayX, L.matH - 0.006 * S, trayZ);
        teaGroup.rotation.y = -0.06;
        animGroup.add(teaGroup);

        const trayFrame = markNamedPart(makeMesh(
            'tea_tray_frame',
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayRecess, 0.005 * S, { upAxis: '+y' }),
            matLacquer
        ));
        trayFrame.position.set(0, L.trayH * 0.5, 0);
        teaGroup.add(trayFrame);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const hx = sx * (L.trayW * 0.5 - 0.006 * S);
            const hGeo = makeTaperedTube(
                [[hx, L.trayH * 0.65, -0.055 * S], [hx + sx * 0.018 * S, L.trayH * 0.85, 0], [hx, L.trayH * 0.65, 0.055 * S]],
                0.005 * S, 10, 6
            );
            const handle = makeMesh(`tea_tray_handle_${tag}`, hGeo, matBrass);
            teaGroup.add(handle);
            hGeo.dispose();
        }

        const trayFloorY = L.trayH - L.trayRecess - 0.003 * S;
        const potX = -0.075 * S;
        const potZ = -0.02 * S;
        const rPot = 0.078 * S;
        const potBodyGeo = makeLatheProfile([
            [0, 0], [rPot * 0.72, 0], [rPot, 0.036 * S], [rPot * 0.96, 0.072 * S],
            [rPot * 0.62, 0.098 * S], [rPot * 0.58, 0.108 * S], [0, 0.108 * S]
        ], 16);
        const potBody = markNamedPart(makeMesh('teapot_body', potBodyGeo, matIron));
        potBody.position.set(potX, trayFloorY, potZ);
        teaGroup.add(potBody);
        potBodyGeo.dispose();

        const potLidGeo = makeLatheProfile([
            [0, 0], [rPot * 0.56, 0], [rPot * 0.52, 0.014 * S], [rPot * 0.22, 0.022 * S], [0, 0.024 * S]
        ], 14);
        const potLid = makeMesh('teapot_lid', potLidGeo, matIron);
        potLid.position.set(potX, trayFloorY + 0.102 * S, potZ);
        teaGroup.add(potLid);
        potLidGeo.dispose();

        const knobGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.022 * S], [0, 0.024 * S]
        ], 10);
        const potKnob = makeMesh('teapot_lid_knob', knobGeo, matBrass);
        potKnob.position.set(potX, trayFloorY + 0.122 * S, potZ);
        teaGroup.add(potKnob);
        knobGeo.dispose();

        const spoutGeo = makeTaperedTube(
            [
                [potX + rPot * 0.72, trayFloorY + 0.048 * S, potZ],
                [potX + rPot * 1.25, trayFloorY + 0.068 * S, potZ],
                [potX + rPot * 1.52, trayFloorY + 0.102 * S, potZ]
            ],
            [0.018 * S, 0.013 * S, 0.009 * S], 10, 8
        );
        const potSpout = makeMesh('teapot_spout', spoutGeo, matIron);
        teaGroup.add(potSpout);
        spoutGeo.dispose();

        const potHandleGeo = makeTaperedTube(
            [
                [potX, trayFloorY + 0.092 * S, potZ - rPot * 0.68],
                [potX, trayFloorY + 0.168 * S, potZ - rPot * 0.42],
                [potX, trayFloorY + 0.184 * S, potZ],
                [potX, trayFloorY + 0.168 * S, potZ + rPot * 0.42],
                [potX, trayFloorY + 0.092 * S, potZ + rPot * 0.68]
            ],
            0.0065 * S, 16, 6
        );
        const potHandle = makeMesh('teapot_handle', potHandleGeo, matIron);
        teaGroup.add(potHandle);
        potHandleGeo.dispose();

        const rCup = 0.034 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [rCup * 0.72, 0], [rCup * 0.96, 0.018 * S], [rCup, 0.056 * S],
            [rCup * 0.86, 0.058 * S], [rCup * 0.76, 0.014 * S], [0, 0.014 * S]
        ], 14);
        const teaDiskGeo = makeLatheProfile([
            [0, 0], [rCup * 0.82, 0], [rCup * 0.84, 0.008 * S], [0, 0.009 * S]
        ], 12);
        const cupCoords = [[0.095 * S, -0.055 * S], [0.115 * S, 0.055 * S]];
        for (let i = 0; i < cupCoords.length; i++) {
            const [cx, cz] = cupCoords[i];
            const cup = makeMesh(`teacup_${i + 1}_body`, cupGeo, matCeramic);
            cup.position.set(cx, trayFloorY, cz);
            const tea = makeMesh(`teacup_${i + 1}_tea`, teaDiskGeo, matTea);
            tea.position.set(cx, trayFloorY + 0.042 * S, cz);
            teaGroup.add(cup, tea);
        }
        cupGeo.dispose();
        teaDiskGeo.dispose();

        // Corner miniature wooden andon floor lantern (localized warm nightMode accent)
        const lx = L.matW * 0.37;
        const lz = -L.matD * 0.25;
        const lanGroup = makeGroup('andon_lantern_group');
        lanGroup.position.set(lx, L.matH - 0.008 * S, lz);
        lanGroup.rotation.y = 0.22;
        animGroup.add(lanGroup);

        const lanBase = markNamedPart(makeMesh(
            'andon_base',
            makeRoundedBox(L.lanternW, 0.022 * S, L.lanternW, 0.006 * S, 2, 2.5),
            matWood
        ));
        lanBase.position.set(0, 0.011 * S, 0);
        const lanTop = makeMesh(
            'andon_top_frame',
            makeRoundedBox(L.lanternW + 0.010 * S, 0.018 * S, L.lanternW + 0.010 * S, 0.005 * S, 2, 2.5),
            matWood
        );
        lanTop.position.set(0, L.lanternH - 0.009 * S, 0);
        const lanCore = markNamedPart(makeMesh(
            'andon_washi_core',
            makeRoundedBox(L.lanternW * 0.72, L.lanternH - 0.042 * S, L.lanternW * 0.72, 0.012 * S, 2, 2.4),
            matGlow,
            false
        ));
        lanCore.position.set(0, L.lanternH * 0.5, 0);
        lanGroup.add(lanBase, lanTop, lanCore);

        const pOff = L.lanternW * 0.42;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
                makeStrutBetween(
                    `andon_post_${tag}`,
                    [sx * pOff, 0.016 * S, sz * pOff],
                    [sx * pOff, L.lanternH - 0.014 * S, sz * pOff],
                    0.0065 * S,
                    matWood,
                    { parent: lanGroup, embed: 0.008 * S }
                );
            }
        }
    }

    // ---- 6. Sockets & Analytical Physics Collider ----
    addSocket('seat_point', animGroup, [zabX, hasZabuton ? L.matH + L.zabH - 0.012 * S : L.matH, zabZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tabletop_center', animGroup, [trayX, L.matH + (hasTeaSet ? L.trayH : 0), trayZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('front_entry', animGroup, [0, 0, L.matD * 0.5], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_tatami_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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