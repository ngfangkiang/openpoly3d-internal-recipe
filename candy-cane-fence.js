// Asset: candy_cane_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked fence) | Rig: static_diorama
// Sculpt: Gingerbread plinth + scalloped icing + spiral-wrapped candy cane pickets + peppermint finials

export const meta = {
    id: 'candy_cane_fence',
    name: 'Candy Cane Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['candy', 'fence', 'holiday', 'fairytale', 'modular', 'boundary', 'winter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peppermint_classic', options: ['peppermint_classic', 'frost_mint', 'berry_gumdrop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.25, min: 1.05, max: 1.55, step: 0.1 },
        picketCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'holly_ribbon', options: ['holly_ribbon', 'gumdrop_garland', 'minimal_cane'] },
        hasFairyLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Peppermint Fence',
            values: { colorway: 'peppermint_classic', accentColor: '', fenceHeight: 1.25, picketCount: 4, topTrimStyle: 'holly_ribbon', hasFairyLights: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Minimal Cane Fence',
            values: { colorway: 'peppermint_classic', accentColor: '', fenceHeight: 1.05, picketCount: 3, topTrimStyle: 'minimal_cane', hasFairyLights: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Berry Garland Fence',
            values: { colorway: 'berry_gumdrop', accentColor: '', fenceHeight: 1.55, picketCount: 5, topTrimStyle: 'gumdrop_garland', hasFairyLights: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Frost Mint Night',
            values: { colorway: 'frost_mint', accentColor: '#FF9E2C', fenceHeight: 1.35, picketCount: 4, topTrimStyle: 'gumdrop_garland', hasFairyLights: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Frost Holly Fence',
            values: { colorway: 'frost_mint', accentColor: '#FF3B6B', fenceHeight: 1.45, picketCount: 5, topTrimStyle: 'holly_ribbon', hasFairyLights: false, nightMode: false }
        }
    },
    relatedAssets: ['candy_cane_gate', 'gingerbread_lantern_post', 'peppermint_corner_pillar', 'gumdrop_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peppermint_classic', 'frost_mint', 'berry_gumdrop'], 'peppermint_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.05, 1.55, 1.25);
    const picketCount = clampInt(options.picketCount, 3, 5, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['holly_ribbon', 'gumdrop_garland', 'minimal_cane'], 'holly_ribbon');
    const hasFairyLights = options.hasFairyLights !== undefined ? Boolean(options.hasFairyLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasFairyLights, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        peppermint_classic: {
            cookie: '#9C6B3F',
            cookieDark: '#6E4726',
            cream: '#FFF6E5',
            stripe: '#C93B4B',
            foliage: '#2E6F40',
            ribbon: '#C93B4B',
            brass: '#D4A24C',
            gumdropA: '#3B8C5A',
            gumdropB: '#FF8A80',
            glow: '#FF9E2C'
        },
        frost_mint: {
            cookie: '#C4A682',
            cookieDark: '#8B6D4B',
            cream: '#EEF5FB',
            stripe: '#2F9B8C',
            foliage: '#3B8C5A',
            ribbon: '#2F6FD6',
            brass: '#C9D6E2',
            gumdropA: '#00E5FF',
            gumdropB: '#FF8A80',
            glow: '#00E5FF'
        },
        berry_gumdrop: {
            cookie: '#7A4F34',
            cookieDark: '#52321E',
            cream: '#FFF2F6',
            stripe: '#C93B72',
            foliage: '#4A8B5C',
            ribbon: '#FF3B6B',
            brass: '#D4A24C',
            gumdropA: '#FF9E2C',
            gumdropB: '#2F6FD6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.peppermint_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.18,
        plinthD: 0.24,
        icingH: 0.048,
        icingD: 0.258,
        postX: 0.875,
        postW: 0.15,
        postD: 0.17,
        postH: fenceHeight * 0.78,
        rFinial: 0.088,
        finialThick: 0.056,
        railLowerY: 0.42,
        railUpperY: fenceHeight * 0.68,
        railH: 0.072,
        railD: 0.056,
        rCane: 0.036,
        rHookArch: 0.068,
        picketCount,
        innerSpanHalf: 0.68
    });

    const matCookie = makeMat('mat_fence_cookie', 'wood_natural', {
        color: pal.cookie, roughness: 0.86, metalness: 0.02,
        microKind: 'cork', aoYRange: [0, L.fenceH]
    });
    const matCookieDark = makeMat('mat_fence_cookie_dark', 'wood_natural', {
        color: pal.cookieDark, roughness: 0.78, metalness: 0.03,
        microKind: 'wood', aoYRange: [0, L.fenceH]
    });
    const matCream = makeMat('mat_fence_cream', 'primary_surface', {
        color: pal.cream, roughness: 0.42, metalness: 0.04,
        aoMode: 'warm', aoYRange: [0, L.fenceH]
    });
    const matStripe = makeMat('mat_fence_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.34, metalness: 0.06,
        aoMode: 'warm'
    });
    const matFoliage = makeMat('mat_fence_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.56, metalness: 0.02
    });
    const matRibbon = makeMat('mat_fence_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.46, metalness: 0.04
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGumA = makeMat('mat_fence_gum_a', 'glass_clear', {
        color: pal.gumdropA, roughness: 0.14, metalness: 0.10
    });
    const matGumB = makeMat('mat_fence_gum_b', 'glass_clear', {
        color: pal.gumdropB, roughness: 0.14, metalness: 0.10
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPeppermintDecal = makeCanvasDecal('mat_peppermint_swirl', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.fillStyle = pal.cream;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        const arms = 6;
        for (let a = 0; a < arms; a++) {
            const baseAng = (a / arms) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            for (let s = 1; s <= 18; s++) {
                const t = s / 18;
                const ang = baseAng + t * 1.15;
                ctx.lineTo(cx + Math.cos(ang) * rMax * t, cy + Math.sin(ang) * rMax * t);
            }
            for (let s = 18; s >= 1; s--) {
                const t = s / 18;
                const ang = baseAng + t * 1.15 + (Math.PI / arms) * 0.92;
                ctx.lineTo(cx + Math.cos(ang) * rMax * t, cy + Math.sin(ang) * rMax * t);
            }
            ctx.closePath();
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
        ctx.fillStyle = pal.cream;
        ctx.fill();
        ctx.lineWidth = w * 0.035;
        ctx.strokeStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peppermint_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_cookie) matByName.mat_fence_cookie.color.set(p.cookie);
        if (matByName.mat_fence_cookie_dark) matByName.mat_fence_cookie_dark.color.set(p.cookieDark);
        if (matByName.mat_fence_cream) matByName.mat_fence_cream.color.set(p.cream);
        if (matByName.mat_fence_stripe) matByName.mat_fence_stripe.color.set(p.stripe);
        if (matByName.mat_fence_foliage) matByName.mat_fence_foliage.color.set(p.foliage);
        if (matByName.mat_fence_ribbon) matByName.mat_fence_ribbon.color.set(p.ribbon);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_gum_a) matByName.mat_fence_gum_a.color.set(p.gumdropA);
        if (matByName.mat_fence_gum_b) matByName.mat_fence_gum_b.color.set(p.gumdropB);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.28);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // 1. Continuous 2.000m Gingerbread Plinth & Scalloped Royal Icing Cap (flatAxes: ['x'] for seamless tiling)
    const plinthGeo = makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.016, {
        segments: 2, smoothness: roleProfile.smoothness, flatAxes: ['x']
    });
    const plinthMesh = markNamedPart(makeMesh('fence_gingerbread_plinth', plinthGeo, matCookie));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const icingCapGeo = makeRoundedBox(L.spanW, L.icingH, L.icingD, 0.018, {
        segments: 2, smoothness: 2.35, flatAxes: ['x']
    });
    const icingCap = markNamedPart(makeMesh('fence_icing_cap', icingCapGeo, matCream));
    icingCap.position.set(0, L.plinthH + L.icingH * 0.5 - 0.008, 0);
    animGroup.add(icingCap);

    // Sculpted icing drips along both +Z and -Z faces (inboard of |x| <= 0.90m)
    const dripGeo = makeLatheProfile([
        [0, 0.0], [0.018, 0.008], [0.024, 0.024], [0.020, 0.052], [0.026, 0.072], [0, 0.078]
    ], 10);
    const dripXs = [-0.74, -0.45, -0.15, 0.15, 0.45, 0.74];
    for (let i = 0; i < dripXs.length; i++) {
        const dx = dripXs[i] + (rand() - 0.5) * 0.03;
        const scaleY = 0.85 + rand() * 0.45;
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const drip = makeMesh(`icing_drip_${zTag}_${i + 1}`, dripGeo, matCream);
            drip.scale.set(1.0, scaleY, 0.65);
            drip.position.set(dx, L.plinthH - 0.052 * scaleY, zSgn * (L.plinthD * 0.5 + 0.006));
            animGroup.add(drip);
        }
    }
    dripGeo.dispose();

    // 2. Continuous 2.000m Horizontal Sugar-Wafer Rails (flatAxes: ['x'])
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, {
        segments: 2, smoothness: 2.4, flatAxes: ['x']
    });
    const railLower = markNamedPart(makeMesh('fence_rail_lower', railGeo, matCookieDark));
    railLower.position.set(0, L.railLowerY, 0);
    const railUpper = markNamedPart(makeMesh('fence_rail_upper', railGeo, matCookieDark));
    railUpper.position.set(0, L.railUpperY, 0);
    animGroup.add(railLower, railUpper);
    railGeo.dispose();

    // 3. Twin End Posts (strictly inset |x| <= 0.965m < 0.998m) with Recessed Panels & Peppermint Finials
    const postShaftH = L.postH - L.plinthH;
    const postShaftGeo = makeRoundedBox(L.postW, postShaftH, L.postD, 0.018, 2, 2.4);
    const postCollarGeo = makeRoundedBox(L.postW + 0.028, 0.056, L.postD + 0.028, 0.016, 2, 2.35);
    const postNeckGeo = makeLatheProfile([
        [0, 0], [0.044, 0], [0.052, 0.016], [0.038, 0.042], [0.046, 0.056], [0, 0.056]
    ], 12);
    const finialPuckGeo = makeLatheProfile([
        [0, -L.finialThick * 0.5],
        [L.rFinial * 0.84, -L.finialThick * 0.5],
        [L.rFinial, -L.finialThick * 0.22],
        [L.rFinial, L.finialThick * 0.22],
        [L.rFinial * 0.84, L.finialThick * 0.5],
        [0, L.finialThick * 0.5]
    ], 18);
    finialPuckGeo.rotateX(Math.PI * 0.5);

    const postPanelFGeo = makeRecessedPanel(L.postW * 0.62, postShaftH * 0.54, 0.024, 0.015, 0.010, 0.004, { face: '+z' });
    const postPanelBGeo = makeRecessedPanel(L.postW * 0.62, postShaftH * 0.54, 0.024, 0.015, 0.010, 0.004, { face: '-z' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const postShaft = markNamedPart(makeMesh(`fence_post_${tag}`, postShaftGeo, matCookie));
        postShaft.position.set(px, L.plinthH + postShaftH * 0.5 - 0.01, 0);
        animGroup.add(postShaft);

        const baseCollar = makeMesh(`post_base_collar_${tag}`, postCollarGeo, matCream);
        baseCollar.position.set(px, L.plinthH + 0.042, 0);
        const topCollar = makeMesh(`post_top_collar_${tag}`, postCollarGeo, matCream);
        topCollar.position.set(px, L.postH - 0.022, 0);
        animGroup.add(baseCollar, topCollar);

        const panelF = makeMesh(`post_panel_f_${tag}`, postPanelFGeo, matCookieDark);
        panelF.position.set(px, L.plinthH + postShaftH * 0.5, L.postD * 0.5 + 0.006);
        const panelB = makeMesh(`post_panel_b_${tag}`, postPanelBGeo, matCookieDark);
        panelB.position.set(px, L.plinthH + postShaftH * 0.5, -(L.postD * 0.5 + 0.006));
        animGroup.add(panelF, panelB);

        const neck = makeMesh(`post_finial_neck_${tag}`, bakeConvexEdgeHighlight(postNeckGeo), matBrass);
        neck.position.set(px, L.postH - 0.004, 0);
        animGroup.add(neck);

        const finial = markNamedPart(makeMesh(`post_peppermint_finial_${tag}`, finialPuckGeo, matCream));
        finial.position.set(px, L.postH + 0.044 + L.rFinial, 0);
        animGroup.add(finial);

        mountSurfaceDecal(`post_mint_decal_f_${tag}`, finial, matPeppermintDecal, [L.rFinial * 1.48, L.rFinial * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal(`post_mint_decal_b_${tag}`, finial, matPeppermintDecal, [L.rFinial * 1.48, L.rFinial * 1.48], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }
    postShaftGeo.dispose();
    postCollarGeo.dispose();
    postNeckGeo.dispose();
    finialPuckGeo.dispose();
    postPanelFGeo.dispose();
    postPanelBGeo.dispose();

    // 4. Sculpted J-Hook Candy Cane Pickets + 3D Spiral Stripe Wraps + Brass Rail Clasps
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCane * 2.55, L.railH + 0.022, L.rCane * 2.45, 0.008, 1, 2.6));
    const archBandGeo = new THREE.TorusGeometry(L.rCane + 0.0035, 0.009, 6, 12);

    for (let i = 0; i < L.picketCount; i++) {
        const u = L.picketCount === 1 ? 0.5 : i / (L.picketCount - 1);
        const cx = -L.innerSpanHalf + u * (L.innerSpanHalf * 2);
        const archCrownBoost = Math.sin(u * Math.PI) * 0.075;
        const caneTopY = L.fenceH - 0.03 + archCrownBoost;
        const straightTopY = caneTopY - L.rHookArch;
        const hookDir = i % 2 === 0 ? 1 : -1;

        const canePts = [
            [0, 0.14, 0],
            [0, L.railLowerY, 0],
            [0, L.railUpperY, 0],
            [0, straightTopY, 0]
        ];
        const archSteps = 8;
        for (let s = 1; s <= archSteps; s++) {
            const ang = Math.PI - (s / archSteps) * Math.PI * 1.12;
            const px = hookDir * (L.rHookArch + Math.cos(ang) * L.rHookArch);
            const py = straightTopY + Math.sin(ang) * L.rHookArch;
            canePts.push([px, py, 0]);
        }

        const caneGeo = makeTaperedTube(canePts, L.rCane, 22, 10, { capEnds: true });
        const caneMesh = markNamedPart(makeMesh(`candy_cane_picket_${i + 1}`, caneGeo, matCream));
        caneMesh.position.set(cx, 0, 0);
        caneMesh.rotation.y = (rand() - 0.5) * 0.09;
        animGroup.add(caneMesh);
        caneGeo.dispose();

        // 3D spiral peppermint ribbon wrapped along straight shaft
        const spiralGeo = wrapRibbonOnSurface(L.rCane, L.plinthH + 0.04, straightTopY - 0.01, {
            turns: 2.6, samples: 22, thickness: 0.007, width: 0.034, embed: 0.0025,
            startDeg: i * 48, profile: 'strap'
        });
        const spiralMesh = makeMesh(`cane_spiral_stripe_${i + 1}`, spiralGeo, matStripe);
        spiralMesh.position.set(cx, 0, 0);
        spiralMesh.rotation.y = caneMesh.rotation.y;
        animGroup.add(spiralMesh);
        spiralGeo.dispose();

        // Angled stripe bands along the curved J-hook arch
        for (let b = 0; b < 3; b++) {
            const ang = Math.PI - ((b + 1) / 4.2) * Math.PI * 1.05;
            const bx = hookDir * (L.rHookArch + Math.cos(ang) * L.rHookArch);
            const by = straightTopY + Math.sin(ang) * L.rHookArch;
            const band = makeMesh(`cane_arch_stripe_${i + 1}_${b + 1}`, archBandGeo, matStripe);
            band.position.set(cx + bx * Math.cos(caneMesh.rotation.y), by, -bx * Math.sin(caneMesh.rotation.y));
            band.rotation.y = caneMesh.rotation.y;
            band.rotation.z = hookDir * (ang - Math.PI * 0.5);
            animGroup.add(band);
        }

        // Brass rail clasps at lower and upper horizontal rail junctions
        const claspLo = makeMesh(`cane_clasp_lo_${i + 1}`, claspGeo, matBrass);
        claspLo.position.set(cx, L.railLowerY, 0);
        const claspHi = makeMesh(`cane_clasp_hi_${i + 1}`, claspGeo, matBrass);
        claspHi.position.set(cx, L.railUpperY, 0);
        animGroup.add(claspLo, claspHi);
    }
    claspGeo.dispose();
    archBandGeo.dispose();

    // 5. Structural Top Trim Variations (holly_ribbon | gumdrop_garland | minimal_cane)
    if (topTrimStyle === 'holly_ribbon') {
        const leafPts = [
            [0, 0], [0.026, 0.028], [0.018, 0.052], [0.034, 0.082],
            [0.012, 0.11], [0, 0.125], [-0.012, 0.11], [-0.034, 0.082],
            [-0.018, 0.052], [-0.026, 0.028]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.014, 0.004, { axis: 'z', cornerRadius: 0.004 });
        const berryGeo = new THREE.SphereGeometry(0.018, 8, 6);
        const bowLoopGeo = makeTaperedTube([
            [0, 0, 0], [0.055, 0.048, 0.012], [0.095, 0.018, 0.016], [0.062, -0.032, 0.010], [0, 0, 0]
        ], 0.016, 12, 7, { profile: 'ribbon', aspect: 1.5 });
        const bowTailGeo = makeTaperedTube([
            [0, 0, 0], [0.036, -0.065, 0.014], [0.058, -0.145, 0.018]
        ], [0.018, 0.022, 0.024], 8, 6, { profile: 'ribbon', aspect: 1.6, capEnds: true });
        const bowKnotGeo = makeRoundedBox(0.042, 0.042, 0.036, 0.012, 2, 2.3);

        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const bowZ = zSgn * (L.railD * 0.5 + 0.018);

            const knot = markNamedPart(makeMesh(`holly_bow_knot_${zTag}`, bowKnotGeo, matRibbon));
            knot.position.set(0, L.railUpperY, bowZ);
            animGroup.add(knot);

            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'l' : 'r';
                const loop = makeMesh(`holly_bow_loop_${zTag}_${xTag}`, bowLoopGeo, matRibbon);
                loop.position.set(0, L.railUpperY, bowZ);
                loop.rotation.y = (zSgn < 0 ? Math.PI : 0) + (xSgn < 0 ? Math.PI : 0);
                if (xSgn < 0) loop.rotation.z = Math.PI;
                animGroup.add(loop);

                const tail = makeMesh(`holly_bow_tail_${zTag}_${xTag}`, bowTailGeo, matRibbon);
                tail.position.set(xSgn * 0.01, L.railUpperY - 0.012, bowZ);
                tail.rotation.y = zSgn < 0 ? Math.PI : 0;
                if (xSgn < 0) tail.rotation.y += Math.PI;
                animGroup.add(tail);
            }

            // Holly sprig on each end post top collar
            for (const pSgn of [-1, 1]) {
                const pTag = pSgn > 0 ? 'l' : 'r';
                const px = pSgn * L.postX;
                const py = L.postH - 0.016;
                const pz = zSgn * (L.postD * 0.5 + 0.016);
                for (const lSgn of [-1, 1]) {
                    const leaf = makeMesh(`post_holly_leaf_${zTag}_${pTag}_${lSgn > 0 ? 'a' : 'b'}`, leafGeo, matFoliage);
                    leaf.position.set(px, py, pz);
                    leaf.rotation.z = lSgn * 0.85;
                    leaf.rotation.x = zSgn * 0.16;
                    animGroup.add(leaf);
                }
                const berry = makeMesh(`post_holly_berry_${zTag}_${pTag}`, berryGeo, matStripe);
                berry.position.set(px, py + 0.008, pz + zSgn * 0.012);
                animGroup.add(berry);
            }
        }
        leafGeo.dispose();
        berryGeo.dispose();
        bowLoopGeo.dispose();
        bowTailGeo.dispose();
        bowKnotGeo.dispose();
    } else if (topTrimStyle === 'gumdrop_garland') {
        const gumGeo = makeSmoothBlob(0.032, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.15, seed: 17 });
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const gz = zSgn * (L.railD * 0.5 + 0.032);
            const swagPts = [];
            const swagSegs = 10;
            for (let s = 0; s <= swagSegs; s++) {
                const t = s / swagSegs;
                const sx = -L.postX + 0.04 + t * (L.postX * 2 - 0.08);
                const sag = Math.sin(t * Math.PI) * 0.16;
                swagPts.push([sx, L.postH - 0.04 - sag, gz + zSgn * Math.sin(t * Math.PI) * 0.018]);
            }
            const swagGeo = makeTaperedTube(swagPts, [0.024, 0.032, 0.036, 0.032, 0.024], 18, 8, { capEnds: true });
            const swagMesh = markNamedPart(makeMesh(`garland_swag_${zTag}`, swagGeo, matFoliage));
            animGroup.add(swagMesh);
            swagGeo.dispose();

            for (let g = 1; g <= 5; g++) {
                const t = g / 6;
                const gx = -L.postX + 0.04 + t * (L.postX * 2 - 0.08);
                const gy = L.postH - 0.04 - Math.sin(t * Math.PI) * 0.16;
                const gum = makeMesh(`garland_gumdrop_${zTag}_${g}`, gumGeo, g % 2 === 0 ? matGumA : matGumB);
                gum.position.set(gx, gy - 0.012, gz + zSgn * (0.026 + Math.sin(t * Math.PI) * 0.018));
                animGroup.add(gum);
            }
        }
        gumGeo.dispose();
    } else {
        // Minimal clean frosting trim bands on posts
        const trimBandGeo = makeRoundedBox(L.postW + 0.018, 0.032, L.postD + 0.018, 0.010, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const band = makeMesh(`post_minimal_band_${tag}`, trimBandGeo, matStripe);
            band.position.set(sgn * L.postX, L.railUpperY, 0);
            animGroup.add(band);
        }
        trimBandGeo.dispose();
    }

    // 6. Optional Festive Fairy Lights (localized <= 5% emissive surface area)
    if (hasFairyLights) {
        const bulbGeo = makeLatheProfile([
            [0, -0.028], [0.015, -0.018], [0.019, 0.002], [0.011, 0.022], [0, 0.026]
        ], 10);
        const socketGeo = new THREE.CylinderGeometry(0.010, 0.012, 0.016, 8);
        const bulbCount = 5;
        const wirePts = [];
        for (let s = 0; s <= 12; s++) {
            const t = s / 12;
            const wx = -L.postX + 0.04 + t * (L.postX * 2 - 0.08);
            const sag = Math.sin(t * Math.PI) * 0.095;
            wirePts.push([wx, L.railUpperY - 0.02 - sag, L.railD * 0.5 + 0.036]);
        }
        const wireGeo = makeTaperedTube(wirePts, 0.005, 16, 6, { capEnds: true });
        const wireMesh = markNamedPart(makeMesh('fairy_light_wire', wireGeo, matBrass));
        animGroup.add(wireMesh);
        wireGeo.dispose();

        for (let b = 0; b < bulbCount; b++) {
            const t = (b + 1) / (bulbCount + 1);
            const bx = -L.postX + 0.04 + t * (L.postX * 2 - 0.08);
            const by = L.railUpperY - 0.02 - Math.sin(t * Math.PI) * 0.095;
            const bz = L.railD * 0.5 + 0.038;

            const sock = makeMesh(`fairy_bulb_socket_${b + 1}`, socketGeo, matBrass);
            sock.position.set(bx, by - 0.008, bz);
            const bulb = makeMesh(`fairy_bulb_glow_${b + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, by - 0.036, bz);
            animGroup.add(sock, bulb);
        }
        bulbGeo.dispose();
        socketGeo.dispose();
    }

    // 7. Standard 2.0m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_candy_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}