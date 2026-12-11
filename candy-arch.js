// Asset: candy_arch | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl-chibi fairytale candy archway with peppermint pillars, frosted keystone, and asymmetric lollipop/lantern props.
// Walkable 4-collider architecture envelope with 512px circular swirl decals and localized night glow.

export const meta = {
    id: 'candy_arch',
    name: 'Fairytale Candy Arch',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['archway_portal', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['candy', 'arch', 'fairytale', 'gate', 'gingerbread', 'lollipop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peppermint_berry', options: ['peppermint_berry', 'mint_caramel', 'cotton_lavender'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        archStyle: { type: 'select', group: 'structure', default: 'classic_round', options: ['classic_round', 'gingerbread_gable'] },
        hasLollipopAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Peppermint Arch', values: { colorway: 'peppermint_berry', accentColor: '', archSpan: 3.6, archStyle: 'classic_round', hasLollipopAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Mint Gate', values: { colorway: 'mint_caramel', accentColor: '', archSpan: 3.0, archStyle: 'classic_round', hasLollipopAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gingerbread Gate', values: { colorway: 'peppermint_berry', accentColor: '#FF9E2C', archSpan: 4.4, archStyle: 'gingerbread_gable', hasLollipopAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sugar Lantern Night', values: { colorway: 'cotton_lavender', accentColor: '#00E5FF', archSpan: 3.8, archStyle: 'classic_round', hasLollipopAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Caramel Gable Arch', values: { colorway: 'mint_caramel', accentColor: '', archSpan: 4.0, archStyle: 'gingerbread_gable', hasLollipopAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gingerbread_cottage', 'lollipop_lamppost', 'gumdrop_fountain', 'wafer_bridge_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peppermint_berry', 'mint_caramel', 'cotton_lavender'], 'peppermint_berry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.0, 4.4, 3.6);
    const archStyle = pick(options.archStyle, ['classic_round', 'gingerbread_gable'], 'classic_round');
    const hasLollipopAndLantern = options.hasLollipopAndLantern !== undefined ? Boolean(options.hasLollipopAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archStyle, hasLollipopAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        peppermint_berry: {
            wafer: '#D9A773', gingerbread: '#A66336', icing: '#FFF6EC',
            stripe: '#E03E52', bush: '#7BD8B8', gumdropA: '#FF7EB6', gumdropB: '#FFD166',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        mint_caramel: {
            wafer: '#DFB684', gingerbread: '#9C5C31', icing: '#F6FFF9',
            stripe: '#34B399', bush: '#FFB7C5', gumdropA: '#FF9F68', gumdropB: '#66D9E8',
            brass: '#D8A852', glow: '#FFBE42'
        },
        cotton_lavender: {
            wafer: '#D5B293', gingerbread: '#8E5A48', icing: '#FAF5FF',
            stripe: '#9B6BFF', bush: '#80D8FF', gumdropA: '#FF85C0', gumdropB: '#A3F7BF',
            brass: '#D6B066', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.peppermint_berry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanScaled = archSpan * S;
    const pillarX = spanScaled * 0.5;
    const plinthW = spanScaled + 2.35 * S;
    const plinthH = 0.24 * S;
    const plinthD = 2.05 * S;
    const pedW = 0.92 * S;
    const pedH = 0.86 * S;
    const pedD = 0.92 * S;
    const drumH = 1.65 * S;
    const rDrum = 0.31 * S;
    const archSpringY = plinthH + pedH + drumH;
    const archRise = (archStyle === 'gingerbread_gable' ? 1.52 : 1.38) * S + (archSpan - 3.6) * 0.18 * S;
    const archApexY = archSpringY + archRise;

    const L = strictLayout({
        S, spanScaled, pillarX, plinthW, plinthH, plinthD,
        icingCapH: 0.09 * S,
        pedW, pedH, pedD,
        drumH, rDrum,
        rArchTube: 0.26 * S,
        archSpringY, archRise, archApexY,
        keystoneW: 1.06 * S, keystoneH: 0.88 * S, keystoneD: 0.68 * S,
        gableRoofW: 1.88 * S, gableRoofD: 1.24 * S, gablePitchH: 0.72 * S, gableRoofThick: 0.13 * S,
        rLolli: 0.44 * S, rLantern: 0.19 * S, rGumdrop: 0.14 * S
    });

    const matWafer = makeMat('mat_candy_wafer', 'stone_mineral', { color: pal.wafer, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matGinger = makeMat('mat_candy_gingerbread', 'wood_natural', { color: pal.gingerbread, roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matIcing = makeMat('mat_candy_icing', 'primary_surface', { color: pal.icing, roughness: 0.44, metalness: 0.04, clearcoat: 0.18 });
    const matStripe = makeMat('mat_candy_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.22, metalness: 0.08, clearcoat: 0.45 });
    const matBush = makeMat('mat_candy_bush', 'cloth_accent', { color: pal.bush, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGumA = makeMat('mat_candy_gumdrop_a', 'secondary_trim', { color: pal.gumdropA, roughness: 0.24, metalness: 0.06, clearcoat: 0.4 });
    const matGumB = makeMat('mat_candy_gumdrop_b', 'secondary_trim', { color: pal.gumdropB, roughness: 0.24, metalness: 0.06, clearcoat: 0.4 });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matSugarGlass = makeMat('mat_candy_glass', 'glass_clear', { color: '#FFFFFF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.42 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.42, nightUseAccent: true
    });

    const swirlDecalMat = makeCanvasDecal('mat_candy_swirl_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        ctx2d.fillStyle = pal.icing;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = w * 0.055;
        for (let k = 0; k < 6; k++) {
            const a0 = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            for (let s = 0; s <= 24; s++) {
                const t = s / 24;
                const rr = rad * 0.94 * t;
                const ang = a0 + t * Math.PI * 1.15;
                const px = cx + Math.cos(ang) * rr;
                const py = cy + Math.sin(ang) * rr;
                if (s === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gumdropB;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peppermint_berry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_gingerbread) matByName.mat_candy_gingerbread.color.set(p.gingerbread);
        if (matByName.mat_candy_icing) matByName.mat_candy_icing.color.set(p.icing);
        if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
        if (matByName.mat_candy_bush) matByName.mat_candy_bush.color.set(p.bush);
        if (matByName.mat_candy_gumdrop_a) matByName.mat_candy_gumdrop_a.color.set(p.gumdropA);
        if (matByName.mat_candy_gumdrop_b) matByName.mat_candy_gumdrop_b.color.set(p.gumdropB);
        if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.18);
            setNightEmissive(matByName.mat_candy_glow, g, 1.42);
        }
    });

    const plinth = markNamedPart(makeMesh('candy_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matWafer));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const frostingCap = markNamedPart(makeMesh('candy_plinth_frosting', makeRoundedBox(L.plinthW - 0.14 * S, L.icingCapH, L.plinthD - 0.14 * S, 0.04 * S, 2, 2.35), matIcing));
    frostingCap.position.set(0, L.plinthH + L.icingCapH * 0.5 - 0.025 * S, 0);
    animGroup.add(frostingCap);

    const floorY = L.plinthH + L.icingCapH - 0.03 * S;

    const stepGeo = makeRoundedBox(0.74 * S, 0.06 * S, 0.42 * S, 0.02 * S, 1, 2.5);
    for (const [si, sx, sz] of [[1, 0, 0.54 * S], [2, 0.08 * S, 0], [3, -0.06 * S, -0.54 * S]]) {
        const clampedZ = Math.max(-L.plinthD * 0.5 + 0.28 * S, Math.min(L.plinthD * 0.5 - 0.28 * S, sz));
        const step = makeMesh(`wafer_step_${si}`, stepGeo, si === 2 ? matGinger : matWafer);
        step.position.set(sx, floorY + 0.015 * S, clampedZ);
        animGroup.add(step);
    }
    stepGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.06 * S, 2, 2.45, 0.90));
    const pedDadoGeo = makeRoundedBox(L.pedW + 0.10 * S, 0.22 * S, L.pedD + 0.10 * S, 0.04 * S, 2, 2.4);
    const pedCapGeo = makeRoundedBox(L.pedW + 0.14 * S, 0.15 * S, L.pedD + 0.14 * S, 0.05 * S, 2, 2.35);
    const buttressGeo = makeRoundedBox(0.28 * S, L.pedH * 0.72, 0.26 * S, 0.04 * S, 2, 2.4, 0.78);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 1.38, 0], [L.rDrum * 1.44, 0.07 * S],
        [L.rDrum * 1.24, 0.16 * S], [L.rDrum * 1.06, 0.20 * S], [0, 0.20 * S]
    ], 16);
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum, 0], [L.rDrum * 0.96, L.drumH * 0.5],
        [L.rDrum * 0.92, L.drumH], [0, L.drumH]
    ], 18);
    const stripeRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rDrum * (1.0 - 0.08 * t),
        0.10 * S, L.drumH - 0.08 * S,
        { turns: 2.2, samples: 40, thickness: 0.036 * S, width: 0.13 * S, embed: 0.012 * S, profile: 'strap' }
    );
    const gumdropGeo = makeLatheProfile([
        [0, 0], [L.rGumdrop, 0], [L.rGumdrop * 0.96, L.rGumdrop * 0.55],
        [L.rGumdrop * 0.55, L.rGumdrop * 1.15], [0, L.rGumdrop * 1.32]
    ], 12);

    const pedBaseY = floorY - 0.02 * S;
    const pedTopY = pedBaseY + L.pedH;

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const px = sgn * L.pillarX;

        const ped = markNamedPart(makeMesh(`pillar_pedestal_${side}`, pedGeo, matGinger));
        ped.position.set(px, pedBaseY + L.pedH * 0.5, 0);
        animGroup.add(ped);

        const dado = makeMesh(`pillar_dado_${side}`, pedDadoGeo, matWafer);
        dado.position.set(px, pedBaseY + 0.11 * S, 0);
        animGroup.add(dado);

        const cap = makeMesh(`pillar_frosting_cap_${side}`, pedCapGeo, matIcing);
        cap.position.set(px, pedTopY + 0.04 * S, 0);
        animGroup.add(cap);

        const rearButtress = makeMesh(`pillar_back_buttress_${side}`, buttressGeo, matWafer);
        rearButtress.position.set(px, pedBaseY + L.pedH * 0.36, -(L.pedD * 0.5 + 0.06 * S));
        animGroup.add(rearButtress);

        const botCollar = makeMesh(`pillar_bot_collar_${side}`, collarGeo, matIcing);
        botCollar.position.set(px, pedTopY + 0.09 * S, 0);
        animGroup.add(botCollar);

        const drum = markNamedPart(makeMesh(`candy_drum_${side}`, drumGeo, matIcing));
        drum.position.set(px, pedTopY + 0.12 * S, 0);
        animGroup.add(drum);

        const stripe = makeMesh(`candy_stripe_spiral_${side}`, stripeRibbonGeo, matStripe);
        stripe.position.set(px, pedTopY + 0.12 * S, 0);
        if (sgn < 0) stripe.rotation.y = Math.PI;
        animGroup.add(stripe);

        const topCollar = makeMesh(`pillar_top_collar_${side}`, collarGeo, matIcing);
        topCollar.position.set(px, L.archSpringY - 0.06 * S, 0);
        animGroup.add(topCollar);

        for (const [gi, gx, gz] of [[1, 0.28 * S, 0.32 * S], [2, -0.28 * S, 0.32 * S], [3, 0, -0.34 * S]]) {
            const gd = makeMesh(`pedestal_gumdrop_${side}_${gi}`, gumdropGeo, (gi + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matGumA : matGumB);
            gd.position.set(px + gx, pedTopY + 0.10 * S, gz);
            animGroup.add(gd);
        }

        const archPts = [];
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            let ax, ay;
            if (archStyle === 'gingerbread_gable') {
                ax = sgn * L.pillarX * (1 - t);
                ay = L.archSpringY - 0.04 * S + L.archRise * Math.pow(t, 0.78);
            } else {
                const ang = t * Math.PI * 0.5;
                ax = sgn * L.pillarX * Math.cos(ang);
                ay = L.archSpringY - 0.04 * S + L.archRise * Math.sin(ang);
            }
            archPts.push([ax, ay, 0]);
        }
        const archTube = markNamedPart(makeMesh(
            `candy_arch_arm_${side}`,
            makeTaperedTube(archPts, [L.rArchTube * 1.06, L.rArchTube * 0.96, L.rArchTube * 0.92], 24, 14),
            matIcing
        ));
        animGroup.add(archTube);

        const bandGeo = makeLatheProfile([
            [0, -0.065 * S], [L.rArchTube * 1.12, -0.065 * S],
            [L.rArchTube * 1.16, 0], [L.rArchTube * 1.12, 0.065 * S], [0, 0.065 * S]
        ], 14);
        for (const frac of [0.18, 0.42, 0.66]) {
            const idx = Math.min(steps - 1, Math.floor(frac * steps));
            const p0 = archPts[idx], p1 = archPts[idx + 1];
            const mx = (p0[0] + p1[0]) * 0.5;
            const my = (p0[1] + p1[1]) * 0.5;
            const band = makeMesh(`arch_candy_band_${side}_${Math.round(frac * 100)}`, bandGeo, matStripe);
            band.position.set(mx, my, 0);
            band.rotation.z = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) - Math.PI * 0.5;
            animGroup.add(band);
        }
        bandGeo.dispose();
    }
    pedGeo.dispose(); pedDadoGeo.dispose(); pedCapGeo.dispose();
    buttressGeo.dispose(); collarGeo.dispose(); drumGeo.dispose(); stripeRibbonGeo.dispose();

    const keystone = markNamedPart(makeMesh(
        'arch_keystone_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keystoneW, L.keystoneH, L.keystoneD, 0.07 * S, 2, 2.4, 0.92)),
        matGinger
    ));
    keystone.position.set(0, L.archApexY, 0);
    animGroup.add(keystone);

    const keystoneIcing = makeMesh(
        'arch_keystone_frosting',
        makeRoundedBox(L.keystoneW + 0.10 * S, 0.16 * S, L.keystoneD + 0.10 * S, 0.05 * S, 2, 2.35),
        matIcing
    );
    keystoneIcing.position.set(0, L.archApexY + L.keystoneH * 0.5 + 0.02 * S, 0);
    animGroup.add(keystoneIcing);

    mountSurfaceDecal('keystone_crest_front', keystone, swirlDecalMat, [0.58 * S, 0.58 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });
    mountSurfaceDecal('keystone_crest_back', keystone, swirlDecalMat, [0.58 * S, 0.58 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    let finialBaseY = L.archApexY + L.keystoneH * 0.5 + 0.09 * S;

    if (archStyle === 'gingerbread_gable') {
        const gableRoofBaseY = L.archApexY + L.keystoneH * 0.5 - 0.04 * S;
        const gableRoof = markNamedPart(makeMesh(
            'arch_gable_canopy',
            makeFlaredRoof(L.gableRoofW, L.gablePitchH, L.gableRoofD, L.gableRoofThick, 0.08 * S, { ridgeAxis: 'x' }),
            matStripe
        ));
        gableRoof.position.set(0, gableRoofBaseY, 0);
        animGroup.add(gableRoof);

        const gableIcingRidge = makeMesh(
            'arch_gable_icing_ridge',
            makeRoundedBox(L.gableRoofW + 0.10 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.4),
            matIcing
        );
        gableIcingRidge.position.set(0, gableRoofBaseY + L.gablePitchH + 0.05 * S, 0);
        animGroup.add(gableIcingRidge);

        const gHalfD = L.gableRoofD * 0.36;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.gableRoofW * 0.38, gz, L.gableRoofW, L.gablePitchH, L.gableRoofD, 0.08 * S, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableInfillGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gWall = makeMesh(`arch_gable_wall_${sgn > 0 ? 'l' : 'r'}`, gableInfillGeo, matGinger);
            gWall.position.set(sgn * (L.gableRoofW * 0.36), gableRoofBaseY, 0);
            animGroup.add(gWall);
        }
        gableInfillGeo.dispose();

        finialBaseY = gableRoofBaseY + L.gablePitchH + 0.12 * S;
    }

    const finialPed = makeMesh('arch_finial_cup', makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.14 * S, 0.12 * S], [0.10 * S, 0.18 * S], [0, 0.18 * S]
    ], 12), matBrass);
    finialPed.position.set(0, finialBaseY - 0.02 * S, 0);
    animGroup.add(finialPed);

    const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.14 * S, 0.14 * S], [0.22 * S, 0.28 * S], [0.12 * S, 0.44 * S], [0, 0.56 * S]
    ], 8)));
    const starGem = markNamedPart(makeMesh('arch_sugar_finial', starGemGeo, matGlow, false));
    starGem.position.set(0, finialBaseY + 0.13 * S, 0);
    animGroup.add(starGem);

    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.18, scaleY: 0.85, scaleZ: 1.05 });
    const bushSpots = [
        [1, L.pillarX + 0.66 * S, 0.34 * S, 1.0],
        [2, L.pillarX + 0.54 * S, -0.36 * S, 0.84],
        [3, -L.pillarX - 0.64 * S, 0.32 * S, 0.95],
        [4, -L.pillarX - 0.52 * S, -0.38 * S, 0.80]
    ];
    for (const [bi, bx, bz, sc] of bushSpots) {
        const cx = Math.max(-L.plinthW * 0.5 + 0.38 * S, Math.min(L.plinthW * 0.5 - 0.38 * S, bx));
        const cz = Math.max(-L.plinthD * 0.5 + 0.34 * S, Math.min(L.plinthD * 0.5 - 0.34 * S, bz));
        const bush = makeMesh(`cotton_candy_bush_${bi}`, bushGeo, matBush);
        bush.position.set(cx, floorY + 0.18 * S * sc, cz);
        bush.scale.setScalar(sc);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasLollipopAndLantern) {
        const lolliBaseX = Math.min(L.plinthW * 0.5 - 0.42 * S, L.pillarX + 0.68 * S);
        const lolliBaseZ = Math.min(L.plinthD * 0.5 - 0.36 * S, 0.36 * S);
        const lolliTopX = lolliBaseX + 0.18 * S;
        const lolliTopY = floorY + 1.56 * S;
        const lolliTopZ = lolliBaseZ + 0.04 * S;

        makeStrutBetween('hero_lollipop_stick', [lolliBaseX, floorY - 0.02 * S, lolliBaseZ], [lolliTopX, lolliTopY, lolliTopZ], 0.045 * S, matIcing, { parent: animGroup, embed: 0.03 * S });

        const lolliDiscGeo = makeLatheProfile([
            [0, -0.09 * S], [L.rLolli * 0.92, -0.09 * S], [L.rLolli, -0.05 * S],
            [L.rLolli, 0.05 * S], [L.rLolli * 0.92, 0.09 * S], [0, 0.09 * S]
        ], 20);
        const lolliDisc = markNamedPart(makeMesh('hero_lollipop_disc', lolliDiscGeo, matStripe));
        lolliDisc.position.set(lolliTopX, lolliTopY + L.rLolli * 0.85, lolliTopZ);
        lolliDisc.rotation.set(Math.PI * 0.5, 0, -0.14);
        animGroup.add(lolliDisc);

        mountSurfaceDecal('lollipop_swirl_front', lolliDisc, swirlDecalMat, [L.rLolli * 1.72, L.rLolli * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
        mountSurfaceDecal('lollipop_swirl_back', lolliDisc, swirlDecalMat, [L.rLolli * 1.72, L.rLolli * 1.72], {
            face: '-y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const macaronGeo = makeRoundedBox(0.46 * S, 0.18 * S, 0.46 * S, 0.07 * S, 2, 2.3);
        const macX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.pillarX + 0.62 * S);
        const macZ = Math.max(-L.plinthD * 0.5 + 0.34 * S, -0.22 * S);
        const macBot = makeMesh('macaron_stack_bot', macaronGeo, matGumA);
        macBot.position.set(macX, floorY + 0.08 * S, macZ);
        const macCream = makeMesh('macaron_stack_cream', makeRoundedBox(0.42 * S, 0.08 * S, 0.42 * S, 0.03 * S, 1, 2.4), matIcing);
        macCream.position.set(macX, floorY + 0.19 * S, macZ);
        const macTop = makeMesh('macaron_stack_top', macaronGeo, matGumB);
        macTop.position.set(macX, floorY + 0.30 * S, macZ);
        macTop.rotation.y = 0.25;
        animGroup.add(macBot, macCream, macTop);
        macaronGeo.dispose();

        const lanternArmY = L.archSpringY - 0.32 * S;
        const lanternX = -L.pillarX + 0.64 * S;
        makeStrutBetween('lantern_bracket_arm', [-L.pillarX, lanternArmY, 0], [lanternX - 0.08 * S, lanternArmY + 0.12 * S, 0], 0.032 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('lantern_bracket_brace', [-L.pillarX, lanternArmY - 0.32 * S, 0], [lanternX - 0.22 * S, lanternArmY + 0.06 * S, 0], 0.024 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

        const lanternCapY = lanternArmY - 0.22 * S;
        makeStrutBetween('lantern_chain_main', [lanternX - 0.10 * S, lanternArmY + 0.11 * S, 0], [lanternX - 0.10 * S, lanternCapY + 0.06 * S, 0], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = makeMesh('sugar_lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.95, 0.08 * S], [0.05 * S, 0.15 * S], [0, 0.16 * S]
        ], 14), matBrass);
        lanternCap.position.set(lanternX - 0.10 * S, lanternCapY - 0.08 * S, 0);
        animGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh('sugar_lantern_core', makeSmoothBlob(L.rLantern * 0.66, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25 }), matGlow, false));
        lanternCore.position.set(lanternX - 0.10 * S, lanternCapY - 0.24 * S, 0);
        animGroup.add(lanternCore);

        const lanternGlass = makeMesh('sugar_lantern_glass', makeLatheProfile([
            [0, 0], [L.rLantern * 0.78, 0.03 * S], [L.rLantern, 0.16 * S],
            [L.rLantern * 0.88, 0.32 * S], [0, 0.34 * S]
        ], 14), matSugarGlass, false);
        lanternGlass.position.set(lanternX - 0.10 * S, lanternCapY - 0.40 * S, 0);
        animGroup.add(lanternGlass);

        const lanternBase = makeMesh('sugar_lantern_finial', makeLatheProfile([
            [0, 0], [0.06 * S, 0.05 * S], [L.rLantern * 0.82, 0.10 * S], [0, 0.10 * S]
        ], 12), matBrass);
        lanternBase.position.set(lanternX - 0.10 * S, lanternCapY - 0.49 * S, 0);
        animGroup.add(lanternBase);
    }

    gumdropGeo.dispose();

    const roofMountY = finialBaseY + 0.68 * S;
    addSocket('front_entry', animGroup, [0, floorY, L.plinthD * 0.5], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.archApexY, L.keystoneD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_candy_plinth', type: 'box', parentNode: animGroup, center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_pillar_l', type: 'box', parentNode: animGroup, center: [L.pillarX, floorY + (L.pedH + L.drumH) * 0.5, 0], halfExtents: [L.pedW * 0.52, (L.pedH + L.drumH) * 0.5, L.pedD * 0.52], layer: 'architecture' });
    addCollider({ name: 'col_pillar_r', type: 'box', parentNode: animGroup, center: [-L.pillarX, floorY + (L.pedH + L.drumH) * 0.5, 0], halfExtents: [L.pedW * 0.52, (L.pedH + L.drumH) * 0.5, L.pedD * 0.52], layer: 'architecture' });
    addCollider({ name: 'col_arch_lintel', type: 'box', parentNode: animGroup, center: [0, L.archApexY, 0], halfExtents: [L.pillarX + L.rArchTube, 0.48 * S, L.keystoneD * 0.55], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}