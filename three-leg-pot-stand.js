// Asset: three_leg_pot_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Three-legged artisan wooden pot stand with splayed turned legs, beveled cradle ring,
// concave drip tray, optional triangular lower shelf, brass rim guard, and warm under-hub glow.

export const meta = {
    id: 'three_leg_pot_stand',
    name: 'Three-Legged Artisan Pot Stand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'plant_stand', 'decorative_pedestal'],
    sceneTags: ['pot_stand', 'plant_stand', 'tripod', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_iron_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.42, max: 0.86, step: 0.04 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        hasRimGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Brass Stand', values: { colorway: 'walnut_brass', accentColor: '', standHeight: 0.62, hasLowerShelf: true, hasRimGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Minimal Tripod', values: { colorway: 'nordic_oak', accentColor: '', standHeight: 0.44, hasLowerShelf: false, hasRimGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Iron & Copper', values: { colorway: 'matte_iron_copper', accentColor: '', standHeight: 0.84, hasLowerShelf: true, hasRimGuard: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Evening Warm Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', standHeight: 0.66, hasLowerShelf: true, hasRimGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Rim Oak Shelf', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', standHeight: 0.56, hasLowerShelf: true, hasRimGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glazed_ceramic_planter', 'midcentury_side_table', 'woven_rattan_basket', 'hanging_macrame_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_iron_copper'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.42, 0.86, 0.62);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const hasRimGuard = options.hasRimGuard !== undefined ? Boolean(options.hasRimGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasLowerShelf, hasRimGuard, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#855632', woodDark: '#5B381E', metal: '#D4A24C',
            tray: '#EDE4D3', rubber: '#2F3339', glow: '#FF9E2C', badgeBg: '#3D2716'
        },
        nordic_oak: {
            wood: '#D2B083', woodDark: '#A98355', metal: '#C2CDD8',
            tray: '#F5F2EA', rubber: '#3A4048', glow: '#FFF0A8', badgeBg: '#5C4732'
        },
        matte_iron_copper: {
            wood: '#3A404A', woodDark: '#262B32', metal: '#C97B53',
            tray: '#DCE2E8', rubber: '#1F2227', glow: '#FFB347', badgeBg: '#23272E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hTotal = standHeight * S;
    const rRingIn = 0.145 * S;
    const ringWall = 0.030 * S;
    const rRingOut = rRingIn + ringWall;
    const rTop = rRingOut + 0.010 * S;
    const legSplay = (0.055 + standHeight * 0.075) * S;
    const rFoot = rTop + legSplay;
    const footPadH = 0.014 * S;
    const ringH = 0.042 * S;
    const cradleY = hTotal - ringH * 0.5;
    const legTopOverhang = 0.022 * S;
    const legTopY = cradleY + ringH * 0.5 + legTopOverhang;
    const shelfY = hTotal * 0.36;
    const shelfThick = 0.022 * S;
    const rStretcher = 0.011 * S;
    const shelfTopY = shelfY + rStretcher + shelfThick - 0.004 * S;
    const trayThick = 0.018 * S;
    const trayBotY = cradleY - ringH * 0.42;
    const dripTrayTopY = trayBotY + trayThick;

    const L = strictLayout({
        S, hTotal, rRingIn, ringWall, rRingOut, rTop, legSplay, rFoot,
        footPadH, ringH, cradleY, legTopOverhang, legTopY,
        rLegTop: 0.021 * S, rLegBot: 0.013 * S,
        shelfY, shelfThick, rStretcher, shelfTopY,
        rHub: 0.036 * S, trayThick, trayBotY, dripTrayTopY,
        guardH: 0.095 * S, rGuardPost: 0.008 * S, rGuardRing: rRingOut - 0.006 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const isIron = colorway === 'matte_iron_copper';
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood,
        roughness: isIron ? 0.54 : 0.72,
        metalness: isIron ? 0.36 : 0.02,
        hdrMetalness: isIron ? 0.72 : 0.02,
        microKind: isIron ? 'metal' : 'wood'
    });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'secondary_trim', {
        color: pal.woodDark,
        roughness: isIron ? 0.62 : 0.78,
        metalness: isIron ? 0.30 : 0.02,
        microKind: isIron ? 'metal' : 'wood'
    });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTray = makeMat('mat_stand_tray', 'primary_surface', {
        color: pal.tray, roughness: 0.38, metalness: 0.04,
        clearcoat: 0.42, clearcoatRoughness: 0.18
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalMaker = makeCanvasDecal('mat_stand_maker_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#EFE6D5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#7A5430';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5B3A1E';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOTANICA', cx, cy - h * 0.09, w * 0.58);
        ctx.font = `600 ${Math.round(w * 0.095)}px sans-serif`;
        ctx.fillStyle = '#9C6B3F';
        ctx.fillText('EST · 1968', cx, cy + h * 0.11, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    const decalBadge = makeCanvasDecal('mat_stand_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6E5C0';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRIPOD · NO.3', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_stand_tray) matByName.mat_stand_tray.color.set(p.tray);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.18);
            setNightEmissive(matByName.mat_stand_glow, g, 1.55);
        }
    });

    const ringSeg = lodSeg(28, 16);
    const tubeSeg = lodSeg(14, 8);
    const radSeg = lodSeg(12, 8);
    const bev = 0.006 * S;
    const yR0 = -L.ringH * 0.5;
    const yR1 = L.ringH * 0.5;

    // 1. Primary Upper Cradle Ring (closed watertight manifold cross-section)
    const cradleRingGeo = makeLatheProfile([
        [L.rRingIn + bev, yR0],
        [L.rRingOut - bev, yR0],
        [L.rRingOut, yR0 + bev],
        [L.rRingOut, yR1 - bev],
        [L.rRingOut - bev, yR1],
        [L.rRingIn + bev, yR1],
        [L.rRingIn, yR1 - bev],
        [L.rRingIn, yR0 + bev],
        [L.rRingIn + bev, yR0]
    ], ringSeg);
    const cradleRing = markNamedPart(makeMesh('stand_cradle_ring', cradleRingGeo, matWood));
    cradleRing.position.set(0, L.cradleY, 0);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    // 2. Concave Ceramic Drip Tray & Central Turned Brass Hub
    const rTray = L.rRingIn + 0.008 * S;
    const trayGeo = makeLatheProfile([
        [0, 0],
        [rTray * 0.88, 0],
        [rTray, L.trayThick * 0.45],
        [rTray, L.trayThick * 1.15],
        [rTray - 0.012 * S, L.trayThick * 1.15],
        [rTray - 0.016 * S, L.trayThick * 0.65],
        [0, L.trayThick * 0.58]
    ], ringSeg);
    const dripTray = markNamedPart(makeMesh('stand_drip_tray', trayGeo, matTray));
    dripTray.position.set(0, L.trayBotY, 0);
    animGroup.add(dripTray);
    trayGeo.dispose();

    const makerDecalDiam = rTray * 0.62;
    mountSurfaceDecal('stand_maker_decal', dripTray, decalMaker, [makerDecalDiam, makerDecalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const hubGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rHub * 0.68, -0.022 * S],
        [L.rHub, -0.010 * S],
        [L.rHub, 0.012 * S],
        [L.rHub * 0.78, 0.020 * S],
        [0, 0.020 * S]
    ], lodSeg(16, 10));
    const centerHub = markNamedPart(makeMesh('stand_center_hub', hubGeo, matMetal));
    centerHub.position.set(0, L.trayBotY - 0.008 * S, 0);
    animGroup.add(centerHub);

    // Subtle localized under-hub warm glow ring for night ambiance
    const rGlowIn = L.rHub * 0.76;
    const rGlowOut = L.rHub * 0.96;
    const glowRingGeo = makeLatheProfile([
        [rGlowIn, -0.005 * S],
        [rGlowOut, -0.005 * S],
        [rGlowOut, 0.005 * S],
        [rGlowIn, 0.005 * S],
        [rGlowIn, -0.005 * S]
    ], lodSeg(18, 10));
    const underGlow = markNamedPart(makeMesh('stand_under_glow', glowRingGeo, matGlow, false));
    underGlow.position.set(0, L.trayBotY - 0.024 * S, 0);
    animGroup.add(underGlow);
    glowRingGeo.dispose();

    // Lower stretcher center hub
    const lowerHub = markNamedPart(makeMesh('stand_lower_hub', hubGeo, matMetal));
    lowerHub.position.set(0, L.shelfY, 0);
    animGroup.add(lowerHub);
    hubGeo.dispose();

    // 3. Three Splayed Tripod Legs, Ferrules, Floor Pads, Cross Arms & Stretchers
    const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.24, 0],
        [L.rLegBot * 1.28, L.footPadH * 0.65],
        [L.rLegBot * 1.12, L.footPadH],
        [0, L.footPadH]
    ], lodSeg(14, 8));
    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.008 * S],
        [0.007 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 8);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rLegTop * 0.85, 0],
        [L.rLegTop * 0.92, 0.010 * S],
        [L.rLegTop * 0.56, 0.022 * S],
        [0, 0.026 * S]
    ], lodSeg(14, 8));

    const tShelf = (L.shelfY - L.footPadH * 0.5) / (L.legTopY - L.footPadH * 0.5);
    const rAtShelf = L.rFoot + (L.rTop - L.rFoot) * tShelf;
    const shelfPts = [];

    for (const [idx, ang] of legAngles.entries()) {
        const n = idx + 1;
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);

        const pBot = [L.rFoot * sx, L.footPadH * 0.5, L.rFoot * sz];
        const pTop = [L.rTop * sx, L.legTopY, L.rTop * sz];
        const pMidLow = [
            pBot[0] + (pTop[0] - pBot[0]) * 0.30,
            pBot[1] + (pTop[1] - pBot[1]) * 0.30,
            pBot[2] + (pTop[2] - pBot[2]) * 0.30
        ];
        const pMidHigh = [
            pBot[0] + (pTop[0] - pBot[0]) * 0.78,
            pBot[1] + (pTop[1] - pBot[1]) * 0.78,
            pBot[2] + (pTop[2] - pBot[2]) * 0.78
        ];

        // Sculpted tapered wooden leg
        const legGeo = makeTaperedTube(
            [pBot, pMidLow, pMidHigh, pTop],
            [L.rLegBot, L.rLegBot * 1.18, L.rLegTop * 0.96, L.rLegTop],
            tubeSeg, radSeg
        );
        const legMesh = markNamedPart(makeMesh(`stand_leg_${n}`, legGeo, matWood));
        animGroup.add(legMesh);
        legGeo.dispose();

        // Brass tapered ferrule sleeve near foot
        const ferT = 0.14;
        const pFerTop = [
            pBot[0] + (pTop[0] - pBot[0]) * ferT,
            pBot[1] + (pTop[1] - pBot[1]) * ferT,
            pBot[2] + (pTop[2] - pBot[2]) * ferT
        ];
        const ferGeo = makeTaperedTube([pBot, pFerTop], [L.rLegBot + 0.0035 * S, L.rLegBot * 1.12 + 0.0035 * S], 6, radSeg);
        const ferrule = markNamedPart(makeMesh(`stand_ferrule_${n}`, ferGeo, matMetal));
        animGroup.add(ferrule);
        ferGeo.dispose();

        // Flat-bottomed rubber floor glide pad
        const glide = makeMesh(`stand_glide_pad_${n}`, glideGeo, matRubber);
        glide.position.set(L.rFoot * sx, 0, L.rFoot * sz);
        animGroup.add(glide);

        // Brass saddle collar & outer rivet pinning leg to cradle ring
        const tCradle = (L.cradleY - pBot[1]) / (pTop[1] - pBot[1]);
        const rAtCradle = L.rFoot + (L.rTop - L.rFoot) * tCradle;
        const collar = makeMesh(
            `stand_leg_collar_${n}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rLegTop * 2.55, L.ringH * 0.78, L.rLegTop * 2.55, 0.006 * S, 2, L.smoothness)),
            matMetal
        );
        collar.position.set(rAtCradle * sx, L.cradleY, rAtCradle * sz);
        collar.rotation.y = ang;
        animGroup.add(collar);

        const bolt = makeMesh(`stand_bolt_${n}`, boltGeo, matMetal);
        bolt.position.set((rAtCradle + L.rLegTop * 1.25) * sx, L.cradleY, (rAtCradle + L.rLegTop * 1.25) * sz);
        bolt.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(bolt);

        // Turned wooden/brass top cap finial on leg tip
        const capFinial = makeMesh(`stand_leg_cap_${n}`, finialGeo, matWoodDark);
        capFinial.position.set(pTop[0], pTop[1] - 0.005 * S, pTop[2]);
        animGroup.add(capFinial);

        // Rubber anti-slip pot pad on top of cradle ring (rotated 60 deg between legs)
        const padAng = ang + Math.PI / 3;
        const rPad = (L.rRingIn + L.rRingOut) * 0.5;
        const potPad = makeMesh(
            `stand_pot_pad_${n}`,
            makeRoundedBox(0.034 * S, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.5),
            matRubber
        );
        potPad.position.set(rPad * Math.sin(padAng), L.cradleY + L.ringH * 0.5 + 0.003 * S, rPad * Math.cos(padAng));
        potPad.rotation.y = padAng;
        animGroup.add(potPad);

        // Radial cross-brace arm from central hub to leg under drip tray
        makeStrutBetween(
            `stand_cross_arm_${n}`,
            [0, L.trayBotY - 0.006 * S, 0],
            [rAtCradle * sx, L.trayBotY - 0.006 * S, rAtCradle * sz],
            0.012 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S, radialSeg: lodSeg(10, 6) }
        );

        // Mid-height Y-stretcher spoke from lower hub to leg
        const legShelfPt = [rAtShelf * sx, L.shelfY, rAtShelf * sz];
        makeStrutBetween(
            `stand_stretcher_${n}`,
            [0, L.shelfY, 0],
            legShelfPt,
            L.rStretcher, matWoodDark, { parent: animGroup, embed: 0.015 * S, radialSeg: lodSeg(10, 6) }
        );

        // Store rounded triangle vertex for optional lower shelf
        const rShelfCorner = rAtShelf - 0.010 * S;
        shelfPts.push([rShelfCorner * sx, rShelfCorner * sz]);

        // Optional Brass Rim Guard Post + Finial
        if (hasRimGuard) {
            const pGuardBot = [L.rGuardRing * sx, L.cradleY + L.ringH * 0.35, L.rGuardRing * sz];
            const pGuardTop = [L.rGuardRing * sx, L.cradleY + L.ringH * 0.5 + L.guardH, L.rGuardRing * sz];
            makeStrutBetween(
                `stand_guard_post_${n}`, pGuardBot, pGuardTop,
                L.rGuardPost, matMetal, { parent: animGroup, embed: 0.010 * S, radialSeg: lodSeg(10, 6) }
            );
            const guardCap = makeMesh(`stand_guard_finial_${n}`, finialGeo, matMetal);
            guardCap.scale.set(0.48, 0.55, 0.48);
            guardCap.position.set(pGuardTop[0], pGuardTop[1] - 0.004 * S, pGuardTop[2]);
            animGroup.add(guardCap);
        }
    }
    glideGeo.dispose();
    boltGeo.dispose();
    finialGeo.dispose();

    // 4. Decorative Front Brass Nameplate Plaque (+Z face of cradle ring)
    const badgePlate = markNamedPart(makeMesh(
        'stand_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
        matMetal
    ));
    badgePlate.position.set(0, L.cradleY, L.rRingOut + 0.004 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('stand_badge_decal', badgePlate, decalBadge, [0.058 * S, 0.019 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 5. Optional Upper Brass Retaining Halo Ring (hasRimGuard)
    if (hasRimGuard) {
        const yHalo = L.cradleY + L.ringH * 0.5 + L.guardH - 0.008 * S;
        const rHIn = L.rGuardRing - 0.007 * S;
        const rHOut = L.rGuardRing + 0.007 * S;
        const haloGeo = makeLatheProfile([
            [rHIn, -0.007 * S],
            [rHOut, -0.007 * S],
            [rHOut, 0.007 * S],
            [rHIn, 0.007 * S],
            [rHIn, -0.007 * S]
        ], ringSeg);
        const guardHalo = markNamedPart(makeMesh('stand_guard_halo', haloGeo, matMetal));
        guardHalo.position.set(0, yHalo, 0);
        animGroup.add(guardHalo);
        haloGeo.dispose();
    }

    // 6. Optional Sculpted Triangular Lower Display Shelf (hasLowerShelf)
    if (hasLowerShelf) {
        const shelfGeo = makeBeveledExtrude(shelfPts, L.shelfThick, 0.006 * S, {
            axis: 'y', cornerRadius: 0.042 * S, cornerSegments: 5, bevelSegments: 2
        });
        const lowerShelf = markNamedPart(makeMesh('stand_lower_shelf', shelfGeo, matWood));
        lowerShelf.position.set(0, L.shelfY + L.rStretcher + L.shelfThick * 0.5 - 0.004 * S, 0);
        animGroup.add(lowerShelf);
        shelfGeo.dispose();

        // Recessed ceramic coaster inlay on lower shelf center
        const rCoaster = rAtShelf * 0.38;
        const coasterGeo = makeLatheProfile([
            [0, 0],
            [rCoaster, 0],
            [rCoaster, 0.006 * S],
            [rCoaster - 0.005 * S, 0.008 * S],
            [0, 0.008 * S]
        ], lodSeg(20, 12));
        const shelfCoaster = makeMesh('stand_shelf_coaster', coasterGeo, matTray);
        shelfCoaster.position.set(0, L.shelfTopY - 0.001 * S, 0);
        animGroup.add(shelfCoaster);
        coasterGeo.dispose();

        // 3 brass corner clip brackets clasping legs to lower shelf
        for (const [idx, ang] of legAngles.entries()) {
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const clip = makeMesh(
                `stand_shelf_clip_${idx + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.032 * S, 0.005 * S, 1, 2.5)),
                matMetal
            );
            clip.position.set((rAtShelf - 0.008 * S) * sx, L.shelfY + L.rStretcher * 0.5, (rAtShelf - 0.008 * S) * sz);
            clip.rotation.y = ang;
            animGroup.add(clip);
        }
    }

    // 7. Standard Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.dripTrayTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasLowerShelf) {
        addSocket('shelf_slot_1', animGroup, [0, L.shelfTopY + 0.007 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addAutoCollider(animGroup, { name: 'col_pot_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}