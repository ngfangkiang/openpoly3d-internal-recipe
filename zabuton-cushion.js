// Asset: zabuton_cushion | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese plush floor cushion with welt piping, silk corner fusa tassels, center tufting, and optional hinoki tatami base.

export const meta = {
    id: 'zabuton_cushion',
    name: 'Zabuton Cushion',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_seating', 'stackable_cushion', 'surface_placement'],
    sceneTags: ['zabuton', 'cushion', 'japanese', 'floor_seating', 'interior', 'tatami', 'furniture', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'indigo_sashiko', options: ['indigo_sashiko', 'crimson_brocade', 'matcha_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cushionSpan: { type: 'number', group: 'proportion', default: 0.64, min: 0.54, max: 0.74, step: 0.05 },
        stackCount: { type: 'integer', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasTatamiBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Indigo Sashiko Zabuton', values: { colorway: 'indigo_sashiko', accentColor: '', cushionSpan: 0.64, stackCount: 1, hasTatamiBase: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Matcha Cushion', values: { colorway: 'matcha_linen', accentColor: '', cushionSpan: 0.54, stackCount: 1, hasTatamiBase: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Ceremonial Triple Stack', values: { colorway: 'crimson_brocade', accentColor: '', cushionSpan: 0.74, stackCount: 3, hasTatamiBase: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Tea Lounge', values: { colorway: 'indigo_sashiko', accentColor: '#FF9E2C', cushionSpan: 0.64, stackCount: 2, hasTatamiBase: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Double Brocade Floor Seat', values: { colorway: 'crimson_brocade', accentColor: '#D4A24C', cushionSpan: 0.69, stackCount: 2, hasTatamiBase: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['chabudai_low_table', 'tatami_floor_mat', 'shoji_sliding_screen', 'andon_paper_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['indigo_sashiko', 'crimson_brocade', 'matcha_linen'], 'indigo_sashiko');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cushionSpan = clamp(options.cushionSpan, 0.54, 0.74, 0.64);
    const stackCount = clampInt(options.stackCount, 1, 3, 1);
    const hasTatamiBase = options.hasTatamiBase !== undefined ? Boolean(options.hasTatamiBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, cushionSpan, stackCount, hasTatamiBase, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        indigo_sashiko: {
            fabric: '#2B4263', trim: '#1B2A42', cord: '#D8B46C',
            wood: '#C8A170', tatami: '#B9B57D', heri: '#1F324D',
            brass: '#D4A24C', ceramic: '#3A3E46', glow: '#FF9E2C', motif: '#E8D9B5'
        },
        crimson_brocade: {
            fabric: '#9E2B38', trim: '#5E1B24', cord: '#E0B45A',
            wood: '#7E502D', tatami: '#C2BA84', heri: '#4A1D24',
            brass: '#D9A74A', ceramic: '#2C282B', glow: '#FF9E2C', motif: '#F4DCA4'
        },
        matcha_linen: {
            fabric: '#557A52', trim: '#344F33', cord: '#E5CFA0',
            wood: '#D6B688', tatami: '#C7C18E', heri: '#2F4830',
            brass: '#CFA052', ceramic: '#4B453F', glow: '#FFB84D', motif: '#F5EFE0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.indigo_sashiko;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierWVal = cushionSpan * S;
    const tierHVal = 0.105 * S;
    const baseHVal = hasTatamiBase ? 0.044 * S : 0;
    const baseWVal = tierWVal + 0.16 * S;
    const stackStepVal = tierHVal * 0.90;
    const topSeatYVal = baseHVal + (stackCount - 1) * stackStepVal + tierHVal + 0.014 * S;

    const L = strictLayout({
        S,
        tierW: tierWVal,
        tierH: tierHVal,
        stackStep: stackStepVal,
        baseW: baseWVal,
        baseH: baseHVal,
        frameBorder: 0.042 * S,
        rPiping: 0.0085 * S,
        rCollar: 0.011 * S,
        rTassel: 0.019 * S,
        tasselLen: 0.056 * S,
        rTuft: 0.036 * S,
        topSeatY: topSeatYVal
    });

    const matFabric = makeMat('mat_zabuton_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_zabuton_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'cloth'
    });
    const matCord = makeMat('mat_zabuton_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.62, metalness: 0.12, microKind: 'cloth'
    });
    const matWood = makeMat('mat_zabuton_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03
    });
    const matTatami = makeMat('mat_zabuton_tatami', 'secondary_trim', {
        color: pal.tatami, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matHeri = makeMat('mat_zabuton_heri', 'cloth_accent', {
        color: pal.heri, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_zabuton_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_zabuton_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.08
    });
    const matGlow = makeMat('mat_zabuton_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMotifDecal = makeCanvasDecal('mat_zabuton_motif_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.07;
        ctx.strokeStyle = pal.motif;
        ctx.lineWidth = Math.max(3, w * 0.012);
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

        ctx.lineWidth = Math.max(2, w * 0.006);
        ctx.setLineDash([w * 0.028, w * 0.018]);
        ctx.strokeRect(pad * 1.55, pad * 1.55, w - pad * 3.1, h - pad * 3.1);
        ctx.setLineDash([]);

        const cx = w * 0.5, cy = h * 0.5;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = Math.max(2, w * 0.005);
        for (let rIdx = 1; rIdx <= 3; rIdx++) {
            const rad = w * (0.11 * rIdx);
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.stroke();
        }
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.09, cy + Math.sin(ang) * h * 0.09);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.34, cy + Math.sin(ang) * h * 0.34);
            ctx.stroke();
        }

        const corners = [
            [pad * 1.9, pad * 1.9], [w - pad * 1.9, pad * 1.9],
            [pad * 1.9, h - pad * 1.9], [w - pad * 1.9, h - pad * 1.9]
        ];
        ctx.globalAlpha = 0.85;
        for (const [qx, qy] of corners) {
            ctx.beginPath();
            ctx.moveTo(qx, qy - w * 0.032);
            ctx.lineTo(qx + w * 0.032, qy);
            ctx.lineTo(qx, qy + w * 0.032);
            ctx.lineTo(qx - w * 0.032, qy);
            ctx.closePath();
            ctx.stroke();
        }
        ctx.globalAlpha = 1.0;
    }, {
        width: 512, height: 512, roughness: 0.82, metalness: 0.04,
        transparent: true, alphaTest: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.indigo_sashiko;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_zabuton_fabric) matByName.mat_zabuton_fabric.color.set(p.fabric);
        if (matByName.mat_zabuton_trim) matByName.mat_zabuton_trim.color.set(p.trim);
        if (matByName.mat_zabuton_cord) matByName.mat_zabuton_cord.color.set(p.cord);
        if (matByName.mat_zabuton_wood) matByName.mat_zabuton_wood.color.set(p.wood);
        if (matByName.mat_zabuton_tatami) matByName.mat_zabuton_tatami.color.set(p.tatami);
        if (matByName.mat_zabuton_heri) matByName.mat_zabuton_heri.color.set(p.heri);
        if (matByName.mat_zabuton_brass) matByName.mat_zabuton_brass.color.set(p.brass);
        if (matByName.mat_zabuton_ceramic) matByName.mat_zabuton_ceramic.color.set(p.ceramic);
        if (matByName.mat_zabuton_glow) {
            matByName.mat_zabuton_glow.color.set(g);
            setDayEmissive(matByName.mat_zabuton_glow, g, 0.18);
            setNightEmissive(matByName.mat_zabuton_glow, g, 1.45);
        }
    });

    if (hasTatamiBase) {
        const frameGeo = bakeConvexEdgeHighlight(
            makeRecessedPanel(L.baseW, L.baseH, L.baseW, L.frameBorder, L.baseH * 0.56, 0.007 * S, { upAxis: '+y' })
        );
        const frameMesh = markNamedPart(makeMesh('zabuton_tatami_frame', frameGeo, matWood));
        frameMesh.position.set(0, L.baseH * 0.5, 0);
        animGroup.add(frameMesh);

        const innerW = L.baseW - L.frameBorder * 2 - 0.008 * S;
        const inlayH = L.baseH * 0.44;
        const inlayMesh = markNamedPart(makeMesh('zabuton_tatami_inlay', makeRoundedBox(innerW, inlayH, innerW, 0.005 * S, 1, 2.5), matTatami));
        inlayMesh.position.set(0, L.baseH * 0.44 + inlayH * 0.5 - 0.004 * S, 0);
        animGroup.add(inlayMesh);

        const heriW = 0.028 * S;
        const heriH = 0.008 * S;
        const heriY = L.baseH * 0.44 + inlayH - 0.001 * S;
        const heriSpecs = [
            { tag: 'n', w: innerW - 0.004 * S, d: heriW, x: 0, z: -(innerW * 0.5 - heriW * 0.5) },
            { tag: 's', w: innerW - 0.004 * S, d: heriW, x: 0, z: innerW * 0.5 - heriW * 0.5 },
            { tag: 'e', w: heriW, d: innerW - heriW * 2 - 0.006 * S, x: innerW * 0.5 - heriW * 0.5, z: 0 },
            { tag: 'w', w: heriW, d: innerW - heriW * 2 - 0.006 * S, x: -(innerW * 0.5 - heriW * 0.5), z: 0 }
        ];
        for (const hs of heriSpecs) {
            const heriMesh = makeMesh(`zabuton_tatami_heri_${hs.tag}`, makeRoundedBox(hs.w, heriH, hs.d, 0.003 * S, 1, 2.5), matHeri);
            heriMesh.position.set(hs.x, heriY, hs.z);
            animGroup.add(heriMesh);
        }

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.baseH + 0.006 * S, 0.052 * S, 0.006 * S, 2, 2.5));
        const cornerOff = L.baseW * 0.5 - 0.022 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const clasp = makeMesh(`zabuton_tatami_clasp_${tag}`, claspGeo, matBrass);
                clasp.position.set(sx * cornerOff, L.baseH * 0.5 + 0.002 * S, sz * cornerOff);
                animGroup.add(clasp);
            }
        }
        claspGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.034 * S, 0.012 * S], [0.032 * S, 0.026 * S],
            [0.024 * S, 0.028 * S], [0.020 * S, 0.014 * S], [0, 0.012 * S]
        ], lodSeg(12, 8));
        const emberGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0.002 * S], [0.010 * S, 0.012 * S], [0, 0.015 * S]
        ], lodSeg(10, 6));
        const dishX = -(L.baseW * 0.5 - 0.058 * S);
        const dishZ = L.baseW * 0.5 - 0.058 * S;
        const aromaDish = markNamedPart(makeMesh('zabuton_aroma_dish', bowlGeo, matCeramic));
        aromaDish.position.set(dishX, L.baseH - 0.002 * S, dishZ);
        const aromaEmber = makeMesh('zabuton_aroma_ember', emberGeo, matGlow, false);
        aromaEmber.position.set(dishX, L.baseH + 0.011 * S, dishZ);
        animGroup.add(aromaDish, aromaEmber);
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.85, 0], [L.rCollar * 1.15, 0.009 * S],
        [L.rCollar * 0.90, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(10, 6));
    const tasselGeo = makeLatheProfile([
        [0, 0], [L.rTassel * 0.95, 0.004 * S], [L.rTassel * 1.05, L.tasselLen * 0.25],
        [L.rTassel * 0.72, L.tasselLen * 0.72], [L.rCollar * 0.75, L.tasselLen], [0, L.tasselLen]
    ], lodSeg(10, 6));
    const rosetteGeo = makeLatheProfile([
        [0, 0], [L.rTuft, 0.003 * S], [L.rTuft * 0.92, 0.011 * S],
        [L.rTuft * 0.45, 0.007 * S], [0, 0.006 * S]
    ], lodSeg(12, 8));
    const beadGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.004 * S], [0.014 * S, 0.010 * S],
        [0.009 * S, 0.015 * S], [0, 0.016 * S]
    ], lodSeg(10, 6));

    let topCrownMesh = null;
    let topTierW = L.tierW;

    for (let t = 0; t < stackCount; t++) {
        const tierScale = 1.0 - t * 0.045;
        const w = L.tierW * tierScale;
        const h = L.tierH * (1.0 - t * 0.03);
        const yBase = L.baseH + t * L.stackStep - (hasTatamiBase && t === 0 ? 0.004 * S : 0);
        const yMid = yBase + h * 0.5;
        const yawJitter = t === 0 ? 0 : (t % 2 === 1 ? 1 : -1) * (0.045 + (rand() - 0.5) * 0.025);

        const tierGroup = new THREE.Group();
        tierGroup.name = `zabuton_tier_${t + 1}_group`;
        tierGroup.position.set(0, yMid, 0);
        tierGroup.rotation.y = yawJitter;
        animGroup.add(tierGroup);

        const bodyGeo = makeRoundedBox(w, h, w, h * 0.45, 3, 2.2);
        const bodyMesh = markNamedPart(makeMesh(`zabuton_tier_${t + 1}_body`, bodyGeo, matFabric));
        tierGroup.add(bodyMesh);

        const crownW = w * 0.84;
        const crownH = h * 0.34;
        const topCrown = markNamedPart(makeMesh(`zabuton_tier_${t + 1}_crown_top`, makeRoundedBox(crownW, crownH, crownW, crownH * 0.44, 2, 2.25), matFabric));
        topCrown.position.set(0, h * 0.40, 0);
        const botBelly = makeMesh(`zabuton_tier_${t + 1}_belly_bot`, makeRoundedBox(crownW * 0.96, crownH * 0.85, crownW * 0.96, crownH * 0.36, 2, 2.25), matFabric);
        botBelly.position.set(0, -h * 0.36, 0);
        tierGroup.add(topCrown, botBelly);

        if (t === stackCount - 1) {
            topCrownMesh = topCrown;
            topTierW = w;
        }

        const halfEdge = w * 0.5 - 0.006 * S;
        const span = halfEdge * 0.92;
        const bulge = halfEdge + 0.007 * S;
        const pipeEdges = [
            { tag: 'f', pts: [[-span, 0, halfEdge], [-span * 0.45, 0.002 * S, bulge], [span * 0.45, 0.002 * S, bulge], [span, 0, halfEdge]] },
            { tag: 'b', pts: [[span, 0, -halfEdge], [span * 0.45, 0.002 * S, -bulge], [-span * 0.45, 0.002 * S, -bulge], [-span, 0, -halfEdge]] },
            { tag: 'l', pts: [[halfEdge, 0, -span], [bulge, 0.002 * S, -span * 0.45], [bulge, 0.002 * S, span * 0.45], [halfEdge, 0, span]] },
            { tag: 'r', pts: [[-halfEdge, 0, span], [-bulge, 0.002 * S, span * 0.45], [-bulge, 0.002 * S, -span * 0.45], [-halfEdge, 0, -span]] }
        ];
        for (const pe of pipeEdges) {
            const pipeGeo = makeTaperedTube(pe.pts, L.rPiping, lodSeg(10, 6), lodSeg(6, 5), { capEnds: true });
            const pipeMesh = makeMesh(`zabuton_tier_${t + 1}_piping_${pe.tag}`, pipeGeo, matTrim);
            tierGroup.add(pipeMesh);
        }

        const tabGeo = makeRoundedBox(0.068 * S * tierScale, 0.012 * S, 0.028 * S * tierScale, 0.004 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (w * 0.5 - 0.016 * S);
                const cz = sz * (w * 0.5 - 0.016 * S);

                const collar = makeMesh(`zabuton_tier_${t + 1}_collar_${cTag}`, collarGeo, matBrass);
                collar.position.set(cx + sx * 0.010 * S, -0.006 * S, cz + sz * 0.010 * S);
                collar.rotation.set(sz * 0.65, 0, -sx * 0.65);

                const tassel = markNamedPart(makeMesh(`zabuton_tier_${t + 1}_tassel_${cTag}`, tasselGeo, matCord));
                tassel.position.set(cx + sx * 0.028 * S, -0.028 * S, cz + sz * 0.028 * S);
                tassel.rotation.set(
                    sz * (0.48 + (rand() - 0.5) * 0.08),
                    (rand() - 0.5) * 0.12,
                    -sx * (0.48 + (rand() - 0.5) * 0.08)
                );
                tierGroup.add(collar, tassel);

                if (t === stackCount - 1) {
                    const cornerTab = makeMesh(`zabuton_corner_tab_${cTag}`, tabGeo, matTrim);
                    cornerTab.position.set(sx * (w * 0.36), h * 0.505, sz * (w * 0.36));
                    cornerTab.rotation.y = Math.atan2(sx, sz);
                    tierGroup.add(cornerTab);
                }
            }
        }
        tabGeo.dispose();

        if (t === stackCount - 1) {
            const topSurfaceY = h * 0.555;
            const rosette = markNamedPart(makeMesh('zabuton_center_rosette', rosetteGeo, matTrim));
            rosette.position.set(0, topSurfaceY - 0.002 * S, 0);
            tierGroup.add(rosette);

            const stitchHalf = L.rTuft * 0.95;
            const stitchA = makeMesh('zabuton_tuft_stitch_x', makeTaperedTube(
                [[-stitchHalf, 0, 0], [0, 0.008 * S, 0], [stitchHalf, 0, 0]], 0.0045 * S, 6, 5, { capEnds: true }
            ), matCord);
            stitchA.position.set(0, topSurfaceY + 0.004 * S, 0);
            const stitchB = makeMesh('zabuton_tuft_stitch_z', makeTaperedTube(
                [[0, 0, -stitchHalf], [0, 0.008 * S, 0], [0, 0, stitchHalf]], 0.0045 * S, 6, 5, { capEnds: true }
            ), matCord);
            stitchB.position.set(0, topSurfaceY + 0.004 * S, 0);

            const centerBead = makeMesh('zabuton_tuft_bead', beadGeo, hasTatamiBase ? matBrass : matGlow);
            centerBead.position.set(0, topSurfaceY + 0.005 * S, 0);
            tierGroup.add(stitchA, stitchB, centerBead);
        }
    }

    collarGeo.dispose();
    tasselGeo.dispose();
    rosetteGeo.dispose();
    beadGeo.dispose();

    if (topCrownMesh) {
        mountSurfaceDecal('zabuton_top_motif_decal', topCrownMesh, matMotifDecal, [topTierW * 0.66, topTierW * 0.66], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('seat_point', animGroup, [0, L.topSeatY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.topSeatY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_zabuton_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}