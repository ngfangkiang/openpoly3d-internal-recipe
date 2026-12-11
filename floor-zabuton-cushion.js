// Asset: floor_zabuton_cushion | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese floor zabuton cushion stack on a woven tatami mat with brocade heri borders, corner silk tassels, miniature andon lantern, and tea coaster.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'floor_zabuton_cushion',
    name: 'Floor Zabuton Cushion',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_seating', 'cushion_stack', 'surface_placement'],
    sceneTags: ['zabuton', 'cushion', 'floor_seating', 'japanese', 'tatami', 'furniture', 'interior', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'indigo_asanoha', options: ['indigo_asanoha', 'crimson_brocade', 'matcha_tatami'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cushionWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.54, max: 0.76, step: 0.04 },
        stackCount: { type: 'integer', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasCornerTassels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Indigo Asanoha Zabuton', values: { colorway: 'indigo_asanoha', accentColor: '', cushionWidth: 0.64, stackCount: 1, hasCornerTassels: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Matcha Cushion', values: { colorway: 'matcha_tatami', accentColor: '', cushionWidth: 0.54, stackCount: 1, hasCornerTassels: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Imperial Triple Stack', values: { colorway: 'crimson_brocade', accentColor: '', cushionWidth: 0.76, stackCount: 3, hasCornerTassels: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Tea Room', values: { colorway: 'indigo_asanoha', accentColor: '#FF9E2C', cushionWidth: 0.68, stackCount: 2, hasCornerTassels: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Double Matcha Seat', values: { colorway: 'matcha_tatami', accentColor: '#E8B84B', cushionWidth: 0.70, stackCount: 2, hasCornerTassels: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['low_chabudai_tea_table', 'shoji_folding_screen', 'tatami_floor_lamp', 'japanese_tea_tray_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['indigo_asanoha', 'crimson_brocade', 'matcha_tatami'], 'indigo_asanoha');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cushionWidth = clamp(options.cushionWidth, 0.54, 0.76, 0.64);
    const stackCount = clampInt(options.stackCount, 1, 3, 1);
    const hasCornerTassels = options.hasCornerTassels !== undefined ? Boolean(options.hasCornerTassels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cushionWidth, stackCount, hasCornerTassels, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        indigo_asanoha: {
            fabric: '#2E4A73', fabricAlt: '#243B5E', trim: '#D8B468', tassel: '#C9444B',
            tatami: '#CBB87A', heri: '#1F2F49', lacquer: '#3B2318', brass: '#D4A24C',
            ceramic: '#E8E3D5', tea: '#4E7D3E', glow: '#FF9E2C'
        },
        crimson_brocade: {
            fabric: '#9E2A35', fabricAlt: '#7F1F29', trim: '#E5BC5E', tassel: '#D8A648',
            tatami: '#D2C086', heri: '#3B1E24', lacquer: '#2A1814', brass: '#E0B254',
            ceramic: '#F0E6D8', tea: '#5B8A42', glow: '#FFAD42'
        },
        matcha_tatami: {
            fabric: '#4C734B', fabricAlt: '#3C5E3B', trim: '#DFC58A', tassel: '#B55B3C',
            tatami: '#C7B87E', heri: '#2F422E', lacquer: '#4A2F1D', brass: '#CFA04A',
            ceramic: '#DDD8C8', tea: '#466E36', glow: '#FFC05A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.indigo_asanoha;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cushW = cushionWidth * S;
    const cushH = 0.115 * S;
    const cushPitchY = cushH * 0.88;
    const matH = 0.026 * S;
    const topSeatY = matH + cushH + (stackCount - 1) * cushPitchY;

    const L = strictLayout({
        S,
        cushW,
        cushD: cushW * 0.96,
        cushH,
        cushPitchY,
        matW: cushW + 0.34 * S,
        matD: cushW + 0.28 * S,
        matH,
        heriW: 0.046 * S,
        heriH: matH + 0.006 * S,
        rPipe: 0.0085 * S,
        rTuft: 0.022 * S,
        rTassel: 0.015 * S,
        tasselLen: 0.068 * S,
        andonW: 0.115 * S,
        andonH: 0.195 * S,
        rCoaster: 0.048 * S,
        rCup: 0.032 * S,
        cupH: 0.066 * S,
        topSeatY,
        stackCount
    });

    const matTatami = makeMat('mat_zabuton_tatami', 'primary_surface', {
        color: pal.tatami, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
    });
    const matHeri = makeMat('mat_zabuton_heri', 'secondary_trim', {
        color: pal.heri, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'cloth'
    });
    const matFabric = makeMat('mat_zabuton_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matFabricAlt = makeMat('mat_zabuton_fabric_alt', 'cloth_accent', {
        color: pal.fabricAlt, roughness: 0.85, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_zabuton_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.16,
        microTexture: true, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_zabuton_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.64, metalness: 0.08,
        microTexture: true, microKind: 'cloth'
    });
    const matLacquer = makeMat('mat_zabuton_lacquer', 'wood_natural', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.06
    });
    const matBrass = makeMat('mat_zabuton_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_zabuton_ceramic', 'glass_clear', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.08
    });
    const matTea = makeMat('mat_zabuton_tea', 'glass_clear', {
        color: pal.tea, roughness: 0.12, metalness: 0.05
    });
    const matLanternGlow = makeMat('mat_zabuton_lantern_glow', 'emissive_core', {
        color: '#FFF5E0', roughness: 0.28, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBrocadeDecal = makeCanvasDecal('mat_zabuton_brocade_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(229, 188, 94, 0.72)';
        ctx.lineWidth = Math.max(3, w * 0.012);
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 244, 214, 0.48)';
        ctx.lineWidth = Math.max(2, w * 0.007);
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();

        const petals = 12;
        for (let k = 0; k < petals; k++) {
            const a0 = (k / petals) * Math.PI * 2;
            const a1 = ((k + 0.5) / petals) * Math.PI * 2;
            const a2 = ((k + 1) / petals) * Math.PI * 2;
            ctx.strokeStyle = 'rgba(229, 188, 94, 0.62)';
            ctx.lineWidth = Math.max(2, w * 0.008);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a0) * rad * 0.78, cy + Math.sin(a0) * rad * 0.78);
            ctx.lineTo(cx + Math.cos(a1) * rad * 0.52, cy + Math.sin(a1) * rad * 0.52);
            ctx.lineTo(cx + Math.cos(a2) * rad * 0.78, cy + Math.sin(a2) * rad * 0.78);
            ctx.stroke();

            ctx.fillStyle = 'rgba(255, 232, 175, 0.42)';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a1) * rad * 0.68, cy + Math.sin(a1) * rad * 0.68, w * 0.014, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.72, metalness: 0.14, clipCircle: true, transparent: true, alphaTest: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.indigo_asanoha;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_zabuton_tatami) matByName.mat_zabuton_tatami.color.set(p.tatami);
        if (matByName.mat_zabuton_heri) matByName.mat_zabuton_heri.color.set(p.heri);
        if (matByName.mat_zabuton_fabric) matByName.mat_zabuton_fabric.color.set(p.fabric);
        if (matByName.mat_zabuton_fabric_alt) matByName.mat_zabuton_fabric_alt.color.set(p.fabricAlt);
        if (matByName.mat_zabuton_trim) matByName.mat_zabuton_trim.color.set(p.trim);
        if (matByName.mat_zabuton_tassel) matByName.mat_zabuton_tassel.color.set(p.tassel);
        if (matByName.mat_zabuton_lacquer) matByName.mat_zabuton_lacquer.color.set(p.lacquer);
        if (matByName.mat_zabuton_brass) matByName.mat_zabuton_brass.color.set(p.brass);
        if (matByName.mat_zabuton_ceramic) matByName.mat_zabuton_ceramic.color.set(p.ceramic);
        if (matByName.mat_zabuton_tea) matByName.mat_zabuton_tea.color.set(p.tea);
        if (matByName.mat_zabuton_lantern_glow) {
            setDayEmissive(matByName.mat_zabuton_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_zabuton_lantern_glow, g, 1.45);
        }
    });

    // 1. Woven Tatami Mat Base & Brocade Heri Borders
    const tatamiGroup = makeGroup('zabuton_tatami_group');
    animGroup.add(tatamiGroup);

    const tatamiBase = markNamedPart(makeMesh(
        'zabuton_tatami_base',
        makeRoundedBox(L.matW, L.matH, L.matD, 0.008 * S, 2, 2.5),
        matTatami
    ));
    tatamiBase.position.set(0, L.matH * 0.5, 0);
    tatamiGroup.add(tatamiBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const heriX = sgn * (L.matW * 0.5 - L.heriW * 0.46);
        const heri = markNamedPart(makeMesh(
            `zabuton_heri_${tag}`,
            makeRoundedBox(L.heriW, L.heriH, L.matD + 0.006 * S, 0.005 * S, 2, 2.5),
            matHeri
        ));
        heri.position.set(heriX, L.heriH * 0.5, 0);
        tatamiGroup.add(heri);

        const stitchX = sgn * (L.matW * 0.5 - L.heriW - 0.003 * S);
        const stitch = makeMesh(
            `zabuton_heri_stitch_${tag}`,
            makeRoundedBox(0.008 * S, 0.006 * S, L.matD - 0.02 * S, 0.002 * S, 1, 2.4),
            matTrim
        );
        stitch.position.set(stitchX, L.matH + 0.002 * S, 0);
        tatamiGroup.add(stitch);
    }

    // 2. Plump Sculpted Zabuton Cushion Stack
    const cushionStackGroup = makeGroup('zabuton_stack_group');
    animGroup.add(cushionStackGroup);

    const tuftCollarGeo = makeLatheProfile([
        [0, 0], [L.rTuft * 1.45, 0], [L.rTuft * 1.25, 0.009 * S],
        [L.rTuft * 0.72, 0.012 * S], [0, 0.010 * S]
    ], 14);
    const tuftKnotGeo = makeLatheProfile([
        [0, 0], [L.rTuft * 0.72, 0.004 * S], [L.rTuft * 0.82, 0.015 * S],
        [L.rTuft * 0.45, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const tasselKnotGeo = makeLatheProfile([
        [0, 0], [L.rTassel * 0.52, 0.004 * S], [L.rTassel * 0.72, 0.014 * S],
        [L.rTassel * 0.48, 0.022 * S], [0, 0.024 * S]
    ], 10);
    const tasselSkirtGeo = makeLatheProfile([
        [0, 0], [L.rTassel * 1.22, 0.002 * S], [L.rTassel * 0.96, L.tasselLen * 0.55],
        [L.rTassel * 0.54, L.tasselLen], [0, L.tasselLen]
    ], 12);
    const tasselBeadGeo = makeLatheProfile([
        [0, 0], [L.rTassel * 0.58, 0.006 * S], [L.rTassel * 0.58, 0.014 * S], [0, 0.020 * S]
    ], 10);

    let topCushionMesh = null;

    for (let i = 0; i < L.stackCount; i++) {
        const tierGroup = makeGroup(`zabuton_tier_${i}`);
        const tierY = L.matH - 0.006 * S + L.cushH * 0.5 + i * L.cushPitchY;
        const yawJitter = i === 0 ? 0 : (rand() - 0.5) * 0.14;
        const widthShrink = 1.0 - i * 0.035;
        const w = L.cushW * widthShrink;
        const d = L.cushD * widthShrink;
        const h = L.cushH;

        tierGroup.position.set(0, tierY, 0);
        tierGroup.rotation.y = yawJitter;
        cushionStackGroup.add(tierGroup);

        const bodyMat = i % 2 === 0 ? matFabric : matFabricAlt;
        const bodyMesh = markNamedPart(makeMesh(
            `zabuton_body_${i}`,
            makeRoundedBox(w, h, d, h * 0.44, 3, 2.2),
            bodyMat
        ));
        tierGroup.add(bodyMesh);
        if (i === L.stackCount - 1) topCushionMesh = bodyMesh;

        const hw = w * 0.5 - 0.006 * S;
        const hd = d * 0.5 - 0.006 * S;
        const pipeEdges = [
            { tag: 'f', pts: [[-hw * 0.92, 0, hd], [0, 0.003 * S, hd + 0.006 * S], [hw * 0.92, 0, hd]] },
            { tag: 'b', pts: [[hw * 0.92, 0, -hd], [0, 0.003 * S, -hd - 0.006 * S], [-hw * 0.92, 0, -hd]] },
            { tag: 'l', pts: [[hw, 0, -hd * 0.92], [hw + 0.006 * S, 0.003 * S, 0], [hw, 0, hd * 0.92]] },
            { tag: 'r', pts: [[-hw, 0, hd * 0.92], [-hw - 0.006 * S, 0.003 * S, 0], [-hw, 0, -hd * 0.92]] }
        ];
        for (const pe of pipeEdges) {
            const pipeGeo = makeTaperedTube(pe.pts, L.rPipe, 10, 8, { capEnds: true });
            const pipeMesh = makeMesh(`zabuton_piping_${pe.tag}_${i}`, pipeGeo, matTrim);
            tierGroup.add(pipeMesh);
        }

        const tuftCollar = markNamedPart(makeMesh(`zabuton_tuft_collar_${i}`, tuftCollarGeo, matTrim));
        tuftCollar.position.set(0, h * 0.5 - 0.009 * S, 0);
        const tuftKnot = makeMesh(`zabuton_tuft_knot_${i}`, tuftKnotGeo, matTassel);
        tuftKnot.position.set(0, h * 0.5 - 0.006 * S, 0);
        tierGroup.add(tuftCollar, tuftKnot);

        const creaseAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
        for (const [ci, ang] of creaseAngles.entries()) {
            const dx = Math.cos(ang);
            const dz = Math.sin(ang);
            const cLen = Math.min(hw, hd) * 0.42;
            const creaseGeo = makeTaperedTube([
                [dx * L.rTuft * 0.9, h * 0.5 - 0.003 * S, dz * L.rTuft * 0.9],
                [dx * cLen * 0.55, h * 0.5 + 0.001 * S, dz * cLen * 0.55],
                [dx * cLen, h * 0.5 - 0.004 * S, dz * cLen]
            ], [0.0045 * S, 0.0035 * S, 0.002 * S], 6, 6, { capEnds: true });
            tierGroup.add(makeMesh(`zabuton_crease_${i}_${ci}`, creaseGeo, matTrim));
        }

        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        for (const [ci, [sx, sz]] of corners.entries()) {
            const cx = sx * (hw - 0.012 * S);
            const cz = sz * (hd - 0.012 * S);
            const fold = makeMesh(
                `zabuton_corner_fold_${i}_${ci}`,
                makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.009 * S, 2, 2.3),
                bodyMat
            );
            fold.position.set(cx, 0, cz);
            fold.rotation.y = Math.PI * 0.25;
            tierGroup.add(fold);

            if (hasCornerTassels) {
                const tx = sx * (hw + 0.006 * S);
                const tz = sz * (hd + 0.006 * S);
                const tGroup = makeGroup(`zabuton_tassel_grp_${i}_${ci}`);
                tGroup.position.set(tx, -0.004 * S, tz);
                const outYaw = Math.atan2(sx, sz);
                const tiltOut = 0.52 + (rand() - 0.5) * 0.14;
                tGroup.rotation.set(0, outYaw, 0);

                const knot = makeMesh(`zabuton_tassel_knot_${i}_${ci}`, tasselKnotGeo, matTrim);
                knot.rotation.x = tiltOut;
                knot.position.set(0, 0, 0.004 * S);

                const bead = makeMesh(`zabuton_tassel_bead_${i}_${ci}`, tasselBeadGeo, matBrass);
                bead.rotation.x = tiltOut;
                bead.position.set(0, -0.012 * S, 0.016 * S);

                const skirt = markNamedPart(makeMesh(`zabuton_tassel_skirt_${i}_${ci}`, tasselSkirtGeo, matTassel));
                skirt.rotation.x = tiltOut + 0.22;
                skirt.position.set(0, -L.tasselLen * 0.72, 0.036 * S);

                tGroup.add(knot, bead, skirt);
                tierGroup.add(tGroup);
            }
        }
    }

    tuftCollarGeo.dispose();
    tuftKnotGeo.dispose();
    tasselKnotGeo.dispose();
    tasselSkirtGeo.dispose();
    tasselBeadGeo.dispose();

    if (topCushionMesh) {
        const decalSize = Math.min(L.cushW, L.cushD) * 0.62;
        mountSurfaceDecal('zabuton_brocade_emblem', topCushionMesh, matBrocadeDecal, [decalSize, decalSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 3. Miniature Japanese Tea-Room Andon Floor Lantern (Rear-Right Corner Focal Accent)
    const andonGroup = makeGroup('zabuton_andon_group');
    const andonX = -L.matW * 0.37;
    const andonZ = -L.matD * 0.35;
    andonGroup.position.set(andonX, L.matH - 0.004 * S, andonZ);
    andonGroup.rotation.y = 0.18;
    animGroup.add(andonGroup);

    const andonPlinthH = 0.020 * S;
    const andonPlinth = markNamedPart(makeMesh(
        'zabuton_andon_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.andonW, andonPlinthH, L.andonW, 0.005 * S, 2, 2.5)),
        matLacquer
    ));
    andonPlinth.position.set(0, andonPlinthH * 0.5, 0);
    andonGroup.add(andonPlinth);

    const postH = L.andonH - andonPlinthH - 0.016 * S;
    const postOff = L.andonW * 0.5 - 0.012 * S;
    const postCorners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [pi, [px, pz]] of postCorners.entries()) {
        const post = makeMesh(
            `zabuton_andon_post_${pi}`,
            makeRoundedBox(0.013 * S, postH, 0.013 * S, 0.003 * S, 1, 2.5),
            matLacquer
        );
        post.position.set(px * postOff, andonPlinthH + postH * 0.5 - 0.004 * S, pz * postOff);
        andonGroup.add(post);
    }

    const shojiCore = markNamedPart(makeMesh(
        'zabuton_andon_shoji_core',
        makeRoundedBox(L.andonW * 0.74, postH * 0.88, L.andonW * 0.74, 0.008 * S, 2, 2.4),
        matLanternGlow,
        false
    ));
    shojiCore.position.set(0, andonPlinthH + postH * 0.48, 0);
    andonGroup.add(shojiCore);

    const topFrameH = 0.018 * S;
    const andonTopFrame = markNamedPart(makeMesh(
        'zabuton_andon_top_frame',
        makeRecessedPanel(L.andonW + 0.008 * S, topFrameH, L.andonW + 0.008 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }),
        matLacquer
    ));
    andonTopFrame.position.set(0, andonPlinthH + postH + topFrameH * 0.35, 0);
    andonGroup.add(andonTopFrame);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.002 * S], [0.009 * S, 0.012 * S],
        [0.014 * S, 0.022 * S], [0, 0.028 * S]
    ], 10);
    const andonFinial = makeMesh('zabuton_andon_finial', finialGeo, matBrass);
    andonFinial.position.set(0, andonPlinthH + postH + topFrameH * 0.75, 0);
    andonGroup.add(andonFinial);
    finialGeo.dispose();

    // 4. Lacquered Tea Coaster & Glazed Ceramic Yunomi Cup (Front-Left Asymmetric Accent)
    const teaGroup = makeGroup('zabuton_tea_group');
    const teaX = L.matW * 0.37;
    const teaZ = L.matD * 0.34;
    teaGroup.position.set(teaX, L.matH - 0.003 * S, teaZ);
    animGroup.add(teaGroup);

    const coasterGeo = makeLatheProfile([
        [0, 0], [L.rCoaster * 0.85, 0], [L.rCoaster, 0.008 * S],
        [L.rCoaster * 0.92, 0.011 * S], [L.rCoaster * 0.68, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const coaster = markNamedPart(makeMesh('zabuton_tea_coaster', coasterGeo, matLacquer));
    teaGroup.add(coaster);

    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.68, 0], [L.rCup * 0.76, 0.008 * S],
        [L.rCup * 1.04, L.cupH * 0.55], [L.rCup * 0.98, L.cupH],
        [L.rCup * 0.84, L.cupH], [L.rCup * 0.80, L.cupH * 0.78], [0, L.cupH * 0.76]
    ], 14);
    const teacup = markNamedPart(makeMesh('zabuton_teacup_body', cupGeo, matCeramic));
    teacup.position.set(0, 0.005 * S, 0);
    teaGroup.add(teacup);

    const teaLiquidGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.78, 0], [L.rCup * 0.78, 0.004 * S], [0, 0.004 * S]
    ], 12);
    const teaLiquid = makeMesh('zabuton_teacup_tea', teaLiquidGeo, matTea, false);
    teaLiquid.position.set(0, 0.005 * S + L.cupH * 0.75, 0);
    teaGroup.add(teaLiquid);

    coasterGeo.dispose();
    cupGeo.dispose();
    teaLiquidGeo.dispose();

    // 5. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.topSeatY, 0], [0, 0, 0], {
        accepts: ['character_rider', 'pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.topSeatY + 0.005 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(tatamiGroup, { name: 'col_zabuton_tatami', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(cushionStackGroup, { name: 'col_zabuton_stack', type: 'box', parentNode: animGroup, layer: 'prop' });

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