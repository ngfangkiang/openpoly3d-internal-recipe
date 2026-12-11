// Asset: straw_haiku_meditation_mat | Pack: interior | OpenPoly3D V1.0 Recipe
// Woven igusa straw tatami meditation mat with brocade heri trim, quilted zabuton & zafu cushions,
// carved cedar haiku calligraphy scroll stand, rolled bolster, and zen tea/incense/andon tray.

export const meta = {
    id: 'straw_haiku_meditation_mat',
    name: 'Straw Haiku Meditation Mat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['meditation_seat', 'surface_placement', 'ambient_lantern'],
    sceneTags: ['meditation', 'mat', 'tatami', 'straw', 'haiku', 'zen', 'interior', 'furniture', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tatami_indigo', options: ['tatami_indigo', 'autumn_maple', 'moss_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        matWidth: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.05 },
        hasHaikuStand: { type: 'boolean', group: 'structure', default: true },
        hasZenTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Indigo Tatami Sanctuary', values: { colorway: 'tatami_indigo', accentColor: '', matWidth: 1.20, hasHaikuStand: true, hasZenTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Straw Mat', values: { colorway: 'moss_cedar', accentColor: '', matWidth: 0.95, hasHaikuStand: false, hasZenTray: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Autumn Shrine Mat', values: { colorway: 'autumn_maple', accentColor: '', matWidth: 1.45, hasHaikuStand: true, hasZenTray: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Evening Haiku', values: { colorway: 'tatami_indigo', accentColor: '#FF9E2C', matWidth: 1.25, hasHaikuStand: true, hasZenTray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scroll & Cushion Only', values: { colorway: 'moss_cedar', accentColor: '#FF6B4A', matWidth: 1.15, hasHaikuStand: true, hasZenTray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bamboo_tea_low_table', 'shoji_folding_screen', 'ceramic_incense_stand', 'woven_floor_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tatami_indigo', 'autumn_maple', 'moss_cedar'], 'tatami_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const matWidth = clamp(options.matWidth, 0.95, 1.45, 1.20);
    const hasHaikuStand = options.hasHaikuStand !== undefined ? Boolean(options.hasHaikuStand) : true;
    const hasZenTray = options.hasZenTray !== undefined ? Boolean(options.hasZenTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, matWidth, hasHaikuStand, hasZenTray, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        tatami_indigo: {
            straw: '#D4BE82', heri: '#2B3F5C', cushion: '#3D5575', bolster: '#E8DEC6',
            wood: '#6E4726', woodDark: '#4D311A', brass: '#D4A24C', ceramic: '#4B6B5E',
            tea: '#5A8F49', seal: '#C93B4B', glow: '#FF9E2C'
        },
        autumn_maple: {
            straw: '#D9B978', heri: '#8C323B', cushion: '#B2434A', bolster: '#EFE3CA',
            wood: '#7A4A28', woodDark: '#523018', brass: '#DFAF54', ceramic: '#3C3A42',
            tea: '#6B994E', seal: '#C93B4B', glow: '#FFB142'
        },
        moss_cedar: {
            straw: '#C8BA7D', heri: '#3B5E47', cushion: '#4E7558', bolster: '#E7DFC8',
            wood: '#8A5D36', woodDark: '#5D3C20', brass: '#CFA049', ceramic: '#6E5A4B',
            tea: '#558C44', seal: '#C93B4B', glow: '#FFD27A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tatami_indigo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        matW: matWidth * S,
        matD: (0.86 + (matWidth - 1.20) * 0.35) * S,
        baseH: 0.016 * S,
        matH: 0.044 * S,
        matTopY: 0.056 * S,
        heriW: 0.068 * S,
        zabW: 0.56 * S,
        zabD: 0.54 * S,
        zabH: 0.068 * S,
        zabTopY: 0.116 * S,
        rZafu: 0.195 * S,
        zafuH: 0.124 * S,
        zafuTopY: 0.230 * S,
        rBolster: 0.064 * S,
        bolsterLen: 0.34 * S,
        scrollW: 0.21 * S,
        scrollH: 0.31 * S,
        standH: 0.42 * S,
        rPost: 0.013 * S,
        trayW: 0.32 * S,
        trayH: 0.032 * S,
        trayD: 0.24 * S,
        rBowl: 0.052 * S,
        rCup: 0.036 * S,
        rBurner: 0.030 * S,
        rEmber: 0.0055 * S,
        hasHaikuStand: hasHaikuStand ? 1 : 0,
        hasZenTray: hasZenTray ? 1 : 0
    });

    const matStraw = makeMat('mat_straw_weave', 'primary_surface', {
        color: pal.straw, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0
    });
    const matHeri = makeMat('mat_cloth_heri', 'secondary_trim', {
        color: pal.heri, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
    });
    const matCushion = makeMat('mat_cloth_zafu', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.75,
        aoMode: 'warm', aoBottom: 0.70, aoTop: 1.0
    });
    const matBolster = makeMat('mat_cloth_bolster', 'cloth_accent', {
        color: pal.bolster, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.65
    });
    const matWood = makeMat('mat_wood_frame', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.6
    });
    const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.6
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_ceramic_glaze', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.06
    });
    const matTea = makeMat('mat_matcha_tea', 'organic_skin', {
        color: pal.tea, roughness: 0.14, metalness: 0.05
    });
    const matAsh = makeMat('mat_incense_ash', 'stone_mineral', {
        color: '#8D9196', roughness: 0.92, metalness: 0.01
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHaikuDecal = makeCanvasDecal('mat_haiku_scroll_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EFE0';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#D6C4A3';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9C835E';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        // Subtle ink bamboo silhouette on the left margin
        ctx.strokeStyle = 'rgba(42, 46, 40, 0.22)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(86, h - 42);
        ctx.quadraticCurveTo(96, h * 0.55, 78, 66);
        ctx.stroke();
        ctx.fillStyle = 'rgba(48, 64, 48, 0.28)';
        for (const [lx, ly, ang] of [[84, 150, -0.55], [96, 178, 0.45], [88, 265, -0.45], [98, 292, 0.52]]) {
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(22, 0, 26, 7, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Haiku header & verses with strict maxWidth
        ctx.fillStyle = '#262320';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('HAIKU', w * 0.55, 108, w * 0.68);

        ctx.strokeStyle = '#B89B6E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, 128);
        ctx.lineTo(w * 0.80, 128);
        ctx.stroke();

        ctx.font = 'italic 28px Georgia, serif';
        ctx.fillText('Warm straw holds the dusk,', w * 0.55, 198, w * 0.72);
        ctx.fillText('Soft wind stirs the quiet reeds,', w * 0.55, 256, w * 0.72);
        ctx.fillText('Still breath finds the moon.', w * 0.55, 314, w * 0.72);

        // Red hanko artist seal stamp at bottom-right
        ctx.fillStyle = '#B8333D';
        ctx.fillRect(w - 118, h - 118, 56, 56);
        ctx.strokeStyle = '#F7EFE0';
        ctx.lineWidth = 3;
        ctx.strokeRect(w - 112, h - 112, 44, 44);
        ctx.fillStyle = '#F7EFE0';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('ZEN', w - 90, h - 82, 38);
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tatami_indigo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_straw_weave) matByName.mat_straw_weave.color.set(p.straw);
        if (matByName.mat_cloth_heri) matByName.mat_cloth_heri.color.set(p.heri);
        if (matByName.mat_cloth_zafu) matByName.mat_cloth_zafu.color.set(p.cushion);
        if (matByName.mat_cloth_bolster) matByName.mat_cloth_bolster.color.set(p.bolster);
        if (matByName.mat_wood_frame) matByName.mat_wood_frame.color.set(p.wood);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.ceramic);
        if (matByName.mat_matcha_tea) matByName.mat_matcha_tea.color.set(p.tea);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Woven Straw Tatami Mat & Cedar Floor Slats ----
    const underFrame = markNamedPart(makeMesh(
        'mat_under_frame',
        makeRoundedBox(L.matW - 0.06 * S, L.baseH, L.matD - 0.06 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    ));
    underFrame.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(underFrame);

    const strawCore = markNamedPart(makeMesh(
        'mat_straw_core',
        makeRoundedBox(L.matW, L.matH, L.matD, 0.014 * S, 2, smooth),
        matStraw
    ));
    strawCore.position.set(0, L.baseH - 0.004 * S + L.matH * 0.5, 0);
    animGroup.add(strawCore);

    // Brocade heri side borders (proud by 0.008 * S to guarantee zero coplanar Z-fighting)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const heriSide = markNamedPart(makeMesh(
            `mat_heri_border_${tag}`,
            makeRoundedBox(L.heriW, L.matH + 0.014 * S, L.matD + 0.014 * S, 0.010 * S, 2, 2.5),
            matHeri
        ));
        heriSide.position.set(sgn * (L.matW * 0.5 - L.heriW * 0.36), L.baseH - 0.004 * S + L.matH * 0.5, 0);
        animGroup.add(heriSide);
    }

    // Front & back slim cedar-bound edge trims tucked cleanly between left/right heri borders
    const innerSpanW = L.matW - L.heriW * 1.92;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const trimEdge = makeMesh(
            `mat_edge_trim_${tag}`,
            makeRoundedBox(innerSpanW, L.matH + 0.008 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matHeri
        );
        trimEdge.position.set(0, L.baseH - 0.004 * S + L.matH * 0.5, sgn * (L.matD * 0.5 + 0.004 * S));
        animGroup.add(trimEdge);
    }

    // Corner bamboo/wood caps + brass rivets (4-view polish & top-down silhouette)
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.matH + 0.022 * S, 0.056 * S, 0.010 * S, 2, 2.4));
    const pinGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0.005 * S, 0.010 * S], [0, 0.010 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.matW * 0.5 - 0.008 * S);
            const cz = sz * (L.matD * 0.5 - 0.004 * S);
            const cap = makeMesh(`mat_corner_cap_${tag}`, capGeo, matWood);
            cap.position.set(cx, L.baseH - 0.004 * S + L.matH * 0.5, cz);
            const pin = makeMesh(`mat_corner_pin_${tag}`, pinGeo, matBrass);
            pin.position.set(cx, L.matTopY + 0.007 * S, cz);
            animGroup.add(cap, pin);
        }
    }
    capGeo.dispose();
    pinGeo.dispose();

    // Subtle woven bamboo tie-cleats along front & back edges for tactile craftsmanship
    const cleatGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        for (const frac of [-0.26, 0.26]) {
            const cleat = makeMesh(`mat_edge_cleat_${sz > 0 ? 'f' : 'b'}_${frac > 0 ? 'l' : 'r'}`, cleatGeo, matWood);
            cleat.position.set(frac * L.matW, L.matTopY + 0.004 * S, sz * (L.matD * 0.5 - 0.022 * S));
            cleat.rotation.y = (rand() - 0.5) * 0.04;
            animGroup.add(cleat);
        }
    }
    cleatGeo.dispose();

    // ---- 2. Quilted Zabuton Cushion & Pleated Zafu Meditation Seat ----
    const seatZ = 0.04 * S;
    const zabuton = markNamedPart(makeMesh(
        'zabuton_cushion',
        makeRoundedBox(L.zabW, L.zabH, L.zabD, 0.032 * S, 3, 2.2),
        matCushion
    ));
    zabuton.position.set(0, L.matTopY + L.zabH * 0.5 - 0.008 * S, seatZ);
    animGroup.add(zabuton);

    // 4 silk corner tassels on the zabuton
    const tasselGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.004 * S], [0.016 * S, 0.024 * S],
        [0.009 * S, 0.040 * S], [0.012 * S, 0.048 * S], [0, 0.052 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const tas = makeMesh(`zabuton_tassel_${tag}`, tasselGeo, matHeri);
            tas.position.set(sx * (L.zabW * 0.5 - 0.018 * S), L.matTopY + 0.014 * S, seatZ + sz * (L.zabD * 0.5 - 0.018 * S));
            tas.rotation.set(sz * 1.15, 0, -sx * 1.15);
            animGroup.add(tas);
        }
    }
    tasselGeo.dispose();

    // Round zafu meditation cushion (watertight lathe profile with crown dimple)
    const zafuGeo = makeLatheProfile([
        [0, 0],
        [L.rZafu * 0.72, 0.002 * S],
        [L.rZafu * 0.96, L.zafuH * 0.24],
        [L.rZafu * 1.00, L.zafuH * 0.52],
        [L.rZafu * 0.94, L.zafuH * 0.80],
        [L.rZafu * 0.66, L.zafuH * 0.98],
        [L.rZafu * 0.28, L.zafuH * 1.00],
        [L.rZafu * 0.12, L.zafuH * 0.92],
        [0, L.zafuH * 0.90]
    ], 18);
    const zafu = markNamedPart(makeMesh('zafu_cushion', zafuGeo, matHeri));
    zafu.position.set(0, L.zabTopY - 0.010 * S, seatZ);
    animGroup.add(zafu);
    zafuGeo.dispose();

    // Central brass/fabric tuft button in zafu top dimple
    const tuftGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.002 * S], [0.024 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0, 0.020 * S]
    ], 10);
    const zafuTuft = makeMesh('zafu_tuft_button', tuftGeo, matBrass);
    zafuTuft.position.set(0, L.zafuTopY - 0.016 * S, seatZ);
    animGroup.add(zafuTuft);
    tuftGeo.dispose();

    // Rear (-Z) carry handle strap on the zafu for back-3/4 visual richness
    const handlePts = [
        [-0.055 * S, L.zabTopY + L.zafuH * 0.42, seatZ - L.rZafu * 0.88],
        [-0.036 * S, L.zabTopY + L.zafuH * 0.45, seatZ - L.rZafu * 1.12],
        [0, L.zabTopY + L.zafuH * 0.46, seatZ - L.rZafu * 1.16],
        [0.036 * S, L.zabTopY + L.zafuH * 0.45, seatZ - L.rZafu * 1.12],
        [0.055 * S, L.zabTopY + L.zafuH * 0.42, seatZ - L.rZafu * 0.88]
    ];
    const zafuHandle = makeMesh(
        'zafu_carry_handle',
        makeTaperedTube(handlePts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 0.45, capEnds: true }),
        matCushion
    );
    animGroup.add(zafuHandle);

    // ---- 3. Rolled Straw & Linen Support Bolster (Rear-Right) ----
    const bolsterGrp = makeGroup('bolster_assembly');
    bolsterGrp.position.set(L.matW * 0.24, L.matTopY + L.rBolster - 0.008 * S, -L.matD * 0.30);
    bolsterGrp.rotation.y = -0.18 + (rand() - 0.5) * 0.05;
    animGroup.add(bolsterGrp);

    const bolsterGeo = makeLatheProfile([
        [0, -L.bolsterLen * 0.5],
        [L.rBolster * 0.88, -L.bolsterLen * 0.49],
        [L.rBolster, -L.bolsterLen * 0.42],
        [L.rBolster * 0.98, 0],
        [L.rBolster, L.bolsterLen * 0.42],
        [L.rBolster * 0.88, L.bolsterLen * 0.49],
        [0, L.bolsterLen * 0.5]
    ], 14);
    const bolsterMesh = markNamedPart(makeMesh('bolster_roll', bolsterGeo, matBolster));
    bolsterMesh.rotation.z = -Math.PI * 0.5;
    bolsterGrp.add(bolsterMesh);
    bolsterGeo.dispose();

    const bCapGeo = makeLatheProfile([
        [0, 0], [L.rBolster * 0.84, 0], [L.rBolster * 0.86, 0.014 * S], [0, 0.016 * S]
    ], 12);
    const bCordGeo = makeLatheProfile([
        [L.rBolster * 0.94, -0.010 * S],
        [L.rBolster * 1.12, -0.006 * S],
        [L.rBolster * 1.14, 0],
        [L.rBolster * 1.12, 0.006 * S],
        [L.rBolster * 0.94, 0.010 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bCap = makeMesh(`bolster_cap_${tag}`, bCapGeo, matHeri);
        bCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bCap.position.set(sgn * (L.bolsterLen * 0.49), 0, 0);
        const bCord = makeMesh(`bolster_cord_${tag}`, bCordGeo, matHeri);
        bCord.rotation.z = -Math.PI * 0.5;
        bCord.position.set(sgn * (L.bolsterLen * 0.30), 0, 0);
        bolsterGrp.add(bCap, bCord);
    }
    bCapGeo.dispose();
    bCordGeo.dispose();

    // ---- 4. Optional Carved Haiku Calligraphy Scroll Stand (Rear-Left) ----
    if (hasHaikuStand) {
        const standGrp = makeGroup('haiku_stand_group');
        standGrp.position.set(-L.matW * 0.29, L.matTopY - 0.006 * S, -L.matD * 0.23);
        standGrp.rotation.y = 0.32;
        animGroup.add(standGrp);

        const standBase = markNamedPart(makeMesh(
            'haiku_stand_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.028 * S, 0.14 * S, 0.008 * S, 2, 2.5)),
            matWoodDark
        ));
        standBase.position.set(0, 0.014 * S, 0);
        standGrp.add(standBase);

        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.25, 0], [L.rPost * 1.10, 0.04 * S],
            [L.rPost, L.standH * 0.5], [L.rPost * 0.95, L.standH * 0.94],
            [L.rPost * 1.25, L.standH * 0.98], [0, L.standH]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`haiku_stand_post_${tag}`, postGeo, matWood));
            post.position.set(sgn * 0.125 * S, 0.020 * S, 0.015 * S);
            standGrp.add(post);
        }
        postGeo.dispose();

        // Top & bottom horizontal cedar scroll rollers with brass end caps
        const rollerGeo = makeLatheProfile([
            [0, -0.145 * S], [0.013 * S, -0.142 * S], [0.013 * S, 0.142 * S], [0, 0.145 * S]
        ], 10);
        const rCapGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.018 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const topRollerY = L.standH - 0.028 * S;
        const botRollerY = topRollerY - L.scrollH;
        for (const [tag, ry] of [['top', topRollerY], ['bot', botRollerY]]) {
            const roller = makeMesh(`haiku_roller_${tag}`, rollerGeo, matWoodDark);
            roller.rotation.z = -Math.PI * 0.5;
            roller.position.set(0, ry, 0.022 * S);
            standGrp.add(roller);
            for (const sgn of [-1, 1]) {
                const cap = makeMesh(`haiku_roller_cap_${tag}_${sgn > 0 ? 'l' : 'r'}`, rCapGeo, matBrass);
                cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                cap.position.set(sgn * 0.140 * S, ry, 0.022 * S);
                standGrp.add(cap);
            }
        }
        rollerGeo.dispose();
        rCapGeo.dispose();

        // Scroll silk backing panel & mounted 512px haiku calligraphy decal
        const scrollPanel = markNamedPart(makeMesh(
            'haiku_scroll_panel',
            makeRoundedBox(L.scrollW, L.scrollH, 0.014 * S, 0.004 * S, 1, 2.6),
            matHeri
        ));
        scrollPanel.position.set(0, (topRollerY + botRollerY) * 0.5, 0.020 * S);
        standGrp.add(scrollPanel);

        mountSurfaceDecal('haiku_scroll_decal', scrollPanel, matHaikuDecal, [L.scrollW * 0.88, L.scrollH * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: standGrp
        });

        // Rear angled brace struts for clean back-3/4 joinery
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `haiku_rear_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.120 * S, topRollerY - 0.06 * S, 0.015 * S],
                [sgn * 0.120 * S, 0.024 * S, -0.052 * S],
                0.0085 * S, matWoodDark, { parent: standGrp, embed: 0.010 * S }
            );
        }
    }

    // ---- 5. Optional Zen Tea, Singing Bowl, Incense & Mini Andon Lantern Tray ----
    const trayX = L.matW * 0.31;
    const trayZ = L.matD * 0.21;
    if (hasZenTray) {
        const trayGrp = makeGroup('zen_tray_group');
        trayGrp.position.set(trayX, L.matTopY - 0.006 * S, trayZ);
        trayGrp.rotation.y = -0.24;
        animGroup.add(trayGrp);

        const trayMesh = markNamedPart(makeMesh(
            'zen_wood_tray',
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        trayGrp.add(trayMesh);

        const trayFloorY = L.trayH - 0.018 * S;

        // Brass singing bowl on a small cloth ring + wooden striker mallet
        const bowlRingGeo = makeLatheProfile([
            [L.rBowl * 0.45, 0], [L.rBowl * 0.82, 0.002 * S], [L.rBowl * 0.84, 0.010 * S],
            [L.rBowl * 0.45, 0.010 * S], [L.rBowl * 0.45, 0]
        ], 14);
        const bowlRing = makeMesh('singing_bowl_ring', bowlRingGeo, matHeri);
        bowlRing.position.set(-0.075 * S, trayFloorY - 0.002 * S, 0.026 * S);
        trayGrp.add(bowlRing);
        bowlRingGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBowl * 0.65, 0.002 * S], [L.rBowl * 0.96, 0.018 * S],
            [L.rBowl, 0.044 * S], [L.rBowl * 0.90, 0.046 * S],
            [L.rBowl * 0.86, 0.016 * S], [L.rBowl * 0.56, 0.008 * S], [0, 0.008 * S]
        ], 16);
        const singingBowl = markNamedPart(makeMesh('singing_bowl', bowlGeo, matBrass));
        singingBowl.position.set(-0.075 * S, trayFloorY + 0.006 * S, 0.026 * S);
        trayGrp.add(singingBowl);
        bowlGeo.dispose();

        const malletGeo = makeLatheProfile([
            [0, -0.055 * S], [0.009 * S, -0.052 * S], [0.008 * S, 0.020 * S],
            [0.013 * S, 0.028 * S], [0.013 * S, 0.052 * S], [0, 0.055 * S]
        ], 10);
        const mallet = makeMesh('singing_mallet', malletGeo, matWoodDark);
        mallet.position.set(-0.070 * S, trayFloorY + 0.011 * S, -0.048 * S);
        mallet.rotation.set(0, 0.22, -Math.PI * 0.5);
        trayGrp.add(mallet);
        malletGeo.dispose();

        // Glazed ceramic matcha cup + glossy matcha tea surface
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.68, 0], [L.rCup * 0.96, 0.020 * S],
            [L.rCup, 0.054 * S], [L.rCup * 0.88, 0.056 * S],
            [L.rCup * 0.84, 0.016 * S], [0, 0.012 * S]
        ], 14);
        const teaCup = markNamedPart(makeMesh('matcha_tea_cup', cupGeo, matCeramic));
        teaCup.position.set(0.076 * S, trayFloorY - 0.002 * S, 0.036 * S);
        trayGrp.add(teaCup);
        cupGeo.dispose();

        const teaSurfGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.84, 0], [L.rCup * 0.84, 0.006 * S], [0, 0.006 * S]
        ], 12);
        const teaSurf = makeMesh('matcha_tea_surface', teaSurfGeo, matTea);
        teaSurf.position.set(0.076 * S, trayFloorY + 0.038 * S, 0.036 * S);
        trayGrp.add(teaSurf);
        teaSurfGeo.dispose();

        // Stone/ceramic incense burner + ash bed + incense stick + glowing ember
        const burnerGeo = makeLatheProfile([
            [0, 0], [L.rBurner * 0.72, 0], [L.rBurner, 0.016 * S],
            [L.rBurner * 0.92, 0.028 * S], [L.rBurner * 0.78, 0.028 * S],
            [L.rBurner * 0.72, 0.012 * S], [0, 0.010 * S]
        ], 12);
        const burner = markNamedPart(makeMesh('incense_burner', burnerGeo, matCeramic));
        burner.position.set(0.006 * S, trayFloorY - 0.002 * S, -0.044 * S);
        trayGrp.add(burner);
        burnerGeo.dispose();

        const ashGeo = makeLatheProfile([[0, 0], [L.rBurner * 0.76, 0], [L.rBurner * 0.74, 0.008 * S], [0, 0.010 * S]], 10);
        const ashBed = makeMesh('incense_ash_bed', ashGeo, matAsh);
        ashBed.position.set(0.006 * S, trayFloorY + 0.014 * S, -0.044 * S);
        trayGrp.add(ashBed);
        ashGeo.dispose();

        const stickBase = [0.006 * S, trayFloorY + 0.018 * S, -0.044 * S];
        const stickTip = [0.036 * S, trayFloorY + 0.112 * S, -0.022 * S];
        makeStrutBetween('incense_stick', stickBase, stickTip, 0.0032 * S, matWoodDark, { parent: trayGrp, embed: 0.004 * S });

        const ember = makeMesh('incense_ember_tip', new THREE.SphereGeometry(L.rEmber, 8, 6), matGlow, false);
        ember.position.set(stickTip[0], stickTip[1], stickTip[2]);
        trayGrp.add(ember);

        // Miniature Andon shoji candle lantern (localized <= 10% warm glow for night_or_state)
        const lanX = 0.088 * S;
        const lanZ = -0.046 * S;
        const lanBase = makeMesh('andon_lantern_base', makeRoundedBox(0.068 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.5), matWoodDark);
        lanBase.position.set(lanX, trayFloorY + 0.005 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('andon_lantern_glow', makeRoundedBox(0.046 * S, 0.092 * S, 0.046 * S, 0.008 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(lanX, trayFloorY + 0.056 * S, lanZ);
        const lanCap = makeMesh('andon_lantern_cap', makeRoundedBox(0.074 * S, 0.014 * S, 0.074 * S, 0.005 * S, 1, 2.5), matWoodDark);
        lanCap.position.set(lanX, trayFloorY + 0.106 * S, lanZ);
        trayGrp.add(lanBase, lanCore, lanCap);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `andon_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.026 * S, trayFloorY + 0.010 * S, lanZ + sz * 0.026 * S],
                    [lanX + sx * 0.026 * S, trayFloorY + 0.102 * S, lanZ + sz * 0.026 * S],
                    0.004 * S, matWoodDark, { parent: trayGrp, embed: 0.005 * S }
                );
            }
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.zafuTopY, seatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('tabletop_center', animGroup, [trayX, L.matTopY + (hasZenTray ? 0.014 * S : 0), trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_meditation_mat_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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