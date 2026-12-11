// Asset: airstream_aluminum_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Iconic mid-century riveted aluminum travel trailer with lofted silver-bullet monocoque, wheel-well chassis,
// articulated curbside porthole door + fold-out step, retractable awning, roof solar/AC array, and tandem/single axle rig.

export const meta = {
    id: 'airstream_aluminum_trailer',
    name: 'Airstream Aluminum Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'openable_doors', 'camp_shelter'],
    sceneTags: ['vehicle', 'trailer', 'camper', 'airstream', 'aluminum', 'retro', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_silver', options: ['classic_silver', 'heritage_gold', 'midnight_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trailerLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.2 },
        hasAwning: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Silver Tandem',
            values: { colorway: 'classic_silver', accentColor: '', trailerLength: 4.8, hasAwning: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Axle',
            values: { colorway: 'classic_silver', accentColor: '#2F6FD6', trailerLength: 4.2, hasAwning: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Flagship Camp Open',
            values: { colorway: 'heritage_gold', accentColor: '', trailerLength: 5.6, hasAwning: true, openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Camp Glow',
            values: { colorway: 'midnight_chrome', accentColor: '#FF9E2C', trailerLength: 5.0, hasAwning: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heritage Cruiser',
            values: { colorway: 'heritage_gold', accentColor: '#C93B4B', trailerLength: 4.6, hasAwning: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['vintage_pickup_tow_truck', 'retro_camp_folding_chair', 'campfire_stone_ring', 'scenic_highway_asphalt_road'],
    trademarkNotice: 'Inspired by classic mid-century riveted aluminum travel trailers; original procedural 3D design.'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, makeLoftSurface, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_silver', 'heritage_gold', 'midnight_chrome'], 'classic_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trailerLength = clamp(options.trailerLength, 4.2, 5.6, 4.8);
    const hasAwning = options.hasAwning !== undefined ? Boolean(options.hasAwning) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trailerLength, hasAwning, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_silver: { shell: '#D6DFE8', chrome: '#E8EFF5', stripe: '#C93B4B', awning: '#FFF6E5', rim: '#D2DCE6', caliper: '#C93B4B', glow: '#FF9E2C' },
        heritage_gold: { shell: '#DFC99B', chrome: '#EDE2C8', stripe: '#2F6FD6', awning: '#F7EFE0', rim: '#D8C292', caliper: '#2F6FD6', glow: '#FFB347' },
        midnight_chrome: { shell: '#4E5866', chrome: '#C6D2DE', stripe: '#00B4D8', awning: '#2D3542', rim: '#9AA6B4', caliper: '#00E5FF', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_silver;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const glowHex = resolveHex(accentColor, pal.glow);
    const isTandem = trailerLength >= 4.7;

    const L = strictLayout({
        S,
        isTandem,
        length: trailerLength * S,
        halfL: trailerLength * 0.5 * S,
        width: 2.16 * S,
        halfW: 1.08 * S,
        groundClearance: 0.36 * S,
        beltlineY: 0.98 * S,
        roofY: 2.38 * S,
        rWheel: 0.36 * S,
        tireW: 0.24 * S,
        trackHalfW: 0.94 * S,
        axleCenterZ: -0.26 * S,
        tandemHalfSpan: 0.42 * S,
        hitchTipZ: (trailerLength * 0.5 + 0.84) * S,
        doorFrontZ: 1.06 * S,
        doorRearZ: 0.34 * S,
        doorBotY: 0.48 * S,
        doorTopY: 1.98 * S,
        rTank: 0.145 * S,
        rPort: 0.135 * S,
        rSpare: 0.31 * S
    });

    const axleZs = L.isTandem ? [L.axleCenterZ + L.tandemHalfSpan, L.axleCenterZ - L.tandemHalfSpan] : [L.axleCenterZ];

    const matShell = makeMat('mat_airstream_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.65, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_airstream_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matStripe = makeMat('mat_airstream_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.36, metalness: 0.10, hdrClearcoat: 0.50
    });
    const matAwning = makeMat('mat_awning_canvas', 'cloth_accent', {
        color: pal.awning, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_chassis_steel', 'secondary_trim', {
        color: '#2A303A', roughness: 0.72, metalness: 0.18, microKind: 'metal'
    });
    const matWood = makeMat('mat_cabin_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matTank = makeMat('mat_propane_tank', 'secondary_trim', {
        color: '#EEF2F6', roughness: 0.42, metalness: 0.14
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_trailer_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matPorchLight = makeMat('mat_porch_light', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_trailer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmberMarker = makeMat('mat_amber_marker', 'emissive_core', {
        color: '#FFB020', roughness: 0.14, metalness: 0.05,
        emissive: '#FFB020', emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: '#FFB020', dayEmissiveIntensity: 0.20, nightEmissive: '#FFB020', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matSolarDecal = makeCanvasDecal('mat_solar_cells', (ctx, w, h) => {
        ctx.fillStyle = '#132238';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6AA8D8';
        ctx.lineWidth = 3;
        const cols = 6;
        const rows = 4;
        for (let i = 1; i < cols; i++) {
            const x = (w / cols) * i;
            ctx.beginPath(); ctx.moveTo(x, 6); ctx.lineTo(x, h - 6); ctx.stroke();
        }
        for (let j = 1; j < rows; j++) {
            const y = (h / rows) * j;
            ctx.beginPath(); ctx.moveTo(6, y); ctx.lineTo(w - 6, y); ctx.stroke();
        }
        ctx.strokeStyle = '#B8C8D8';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 256, roughness: 0.16, metalness: 0.35, transparent: false });

    const matPlateDecal = makeCanvasDecal('mat_license_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1DE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3A5A';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(14, 14, w - 28, 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SILVER BULLET · USA', w * 0.5, 40, w - 40);
        ctx.fillStyle = '#1D2B44';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('AIR-68', w * 0.5, 114, w - 48);
    }, { width: 256, height: 144, roughness: 0.32, metalness: 0.12, transparent: false });

    const matBadgeDecal = makeCanvasDecal('mat_side_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(12, 24, w - 24, h - 48);
        ctx.strokeStyle = '#E4ECF2';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 28, w - 32, h - 56);
        ctx.fillStyle = '#E8EFF5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AIRSTREAM', w * 0.5, h * 0.62, w - 56);
    }, { width: 512, height: 128, roughness: 0.24, metalness: 0.45, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
        const sx = rHex(applied.accentColor, p.stripe);
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airstream_shell) matByName.mat_airstream_shell.color.set(p.shell);
        if (matByName.mat_airstream_chrome) matByName.mat_airstream_chrome.color.set(p.chrome);
        if (matByName.mat_airstream_stripe) matByName.mat_airstream_stripe.color.set(sx);
        if (matByName.mat_awning_canvas) matByName.mat_awning_canvas.color.set(p.awning);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.caliper);
        if (matByName.mat_porch_light) {
            matByName.mat_porch_light.color.set(gx);
            setDayEmissive(matByName.mat_porch_light, gx, 0.24);
            setNightEmissive(matByName.mat_porch_light, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Lower Wheel-Well Chassis Skirt (carves clean arches around single or tandem axles)
    const lowerHullGeo = makeWheelWellChassis({
        length: L.length * 0.94,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.02 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.40 * S,
        trunkLength: 0.40 * S,
        cornerRadius: 0.20 * S,
        axles: axleZs.map((z) => ({ z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }))
    });
    const lowerHull = markNamedPart(makeMesh('trailer_lower_hull', lowerHullGeo, matShell));
    chassisPivot.add(lowerHull);
    lowerHullGeo.dispose();

    // 2. Iconic Lofted Silver-Bullet Upper Aluminum Monocoque Shell
    const makeArchProfile = (hw, botY, topY) => {
        const pts = [];
        const h = topY - botY;
        const archPts = 14;
        for (let i = 0; i <= archPts; i++) {
            const ang = Math.PI * (i / archPts);
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const px = Math.sign(c) * Math.pow(Math.abs(c), 0.78) * hw;
            const py = botY + Math.pow(Math.max(0, s), 0.82) * h;
            pts.push([px, py]);
        }
        pts.push([-hw * 0.96, botY]);
        pts.push([0, botY]);
        pts.push([hw * 0.96, botY]);
        return pts;
    };

    const bulletZ = L.halfL * 0.99;
    const shellBaseY = L.beltlineY - 0.06 * S;
    const bulletSpecs = [
        { z: -bulletZ, hw: L.halfW * 0.34, by: shellBaseY + 0.16 * S, ty: L.beltlineY + 0.56 * S },
        { z: -bulletZ * 0.93, hw: L.halfW * 0.76, by: shellBaseY + 0.04 * S, ty: L.roofY - 0.24 * S },
        { z: -bulletZ * 0.82, hw: L.halfW * 0.96, by: shellBaseY, ty: L.roofY - 0.04 * S },
        { z: -bulletZ * 0.62, hw: L.halfW * 1.00, by: shellBaseY, ty: L.roofY },
        { z: 0, hw: L.halfW * 1.00, by: shellBaseY, ty: L.roofY },
        { z: bulletZ * 0.62, hw: L.halfW * 1.00, by: shellBaseY, ty: L.roofY },
        { z: bulletZ * 0.82, hw: L.halfW * 0.96, by: shellBaseY, ty: L.roofY - 0.04 * S },
        { z: bulletZ * 0.93, hw: L.halfW * 0.76, by: shellBaseY + 0.04 * S, ty: L.roofY - 0.24 * S },
        { z: bulletZ, hw: L.halfW * 0.34, by: shellBaseY + 0.16 * S, ty: L.beltlineY + 0.56 * S }
    ];
    const shellPath = bulletSpecs.map((st) => [0, 0, st.z]);
    const shellStations = bulletSpecs.map((st, idx) => ({
        t: idx / (bulletSpecs.length - 1),
        profile: makeArchProfile(st.hw, st.by, st.ty),
        scaleX: 1,
        scaleY: 1
    }));
    const upperShellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: 24, radialSeg: 18, closed: false,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const upperShell = markNamedPart(makeMesh('trailer_bullet_shell', upperShellGeo, matShell));
    chassisPivot.add(upperShell);
    upperShellGeo.dispose();

    // 3. Riveted Aluminum Seam Rib Bands (top-down & 3/4 silhouette detail)
    const ribZs = [-0.62, -0.31, 0.0, 0.31, 0.62].map((f) => f * bulletZ);
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const archPts = [];
        const segs = 12;
        for (let k = 0; k <= segs; k++) {
            const ang = Math.PI * (k / segs);
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const px = Math.sign(c) * Math.pow(Math.abs(c), 0.78) * (L.halfW + 0.008 * S);
            const py = shellBaseY + Math.pow(Math.max(0, s), 0.82) * (L.roofY - shellBaseY) + 0.008 * S;
            archPts.push([px, py, rz]);
        }
        const ribGeo = makeTaperedTube(archPts, 0.013 * S, 16, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
        chassisPivot.add(makeMesh(`shell_seam_rib_${i + 1}`, ribGeo, matChrome));
        ribGeo.dispose();
    }

    // 4. Perimeter Anodized Rub Rail & Retro Waist Accent Stripe
    const rubRailLen = L.length * 0.78;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`rub_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.055 * S, rubRailLen, 0.012 * S, 2, 2.5)), matChrome);
        rail.position.set(sgn * (L.halfW + 0.010 * S), L.beltlineY, 0);
        const stripe = makeMesh(`waist_stripe_${tag}`, makeRoundedBox(0.018 * S, 0.082 * S, rubRailLen * 0.96, 0.006 * S, 1, 2.6), matStripe);
        stripe.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY + 0.075 * S, 0);
        chassisPivot.add(rail, stripe);
    }

    // Side Airstream Emblem Decal on street side (+X)
    const badgePanel = makeMesh('side_badge_plate', makeRoundedBox(0.016 * S, 0.14 * S, 0.62 * S, 0.005 * S, 1, 2.4), matChrome);
    badgePanel.position.set(L.halfW + 0.008 * S, L.beltlineY + 0.18 * S, 0.25 * S);
    chassisPivot.add(badgePanel);
    mountSurfaceDecal('decal_side_badge', badgePanel, matBadgeDecal, [0.58 * S, 0.12 * S], { face: '+x', surfaceOffset: 0.0045 });

    // 5. Front A-Frame Tow Tongue, Hitch Coupler, Jockey Jack & Twin LP Propane Tanks (+Z)
    const tongueStartZ = L.halfL * 0.78;
    const tongueY = L.groundClearance + 0.05 * S;
    makeStrutBetween('tow_tongue_beam_l', [0.56 * S, tongueY, tongueStartZ], [0.04 * S, tongueY, L.hitchTipZ], 0.042 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('tow_tongue_beam_r', [-0.56 * S, tongueY, tongueStartZ], [-0.04 * S, tongueY, L.hitchTipZ], 0.042 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('tow_tongue_crossbar', [-0.42 * S, tongueY, L.halfL + 0.18 * S], [0.42 * S, tongueY, L.halfL + 0.18 * S], 0.036 * S, matSteel, { parent: chassisPivot });

    const coupler = makeMesh('hitch_coupler', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.26 * S, 0.022 * S, 2, 2.4)), matChrome);
    coupler.position.set(0, tongueY + 0.03 * S, L.hitchTipZ + 0.06 * S);
    const jackPost = makeMesh('tongue_jack_post', makeRoundedBox(0.065 * S, 0.58 * S, 0.065 * S, 0.014 * S, 2, 2.4), matSteel);
    jackPost.position.set(0, L.groundClearance - 0.08 * S, L.hitchTipZ - 0.14 * S);
    const jackFoot = makeMesh('tongue_jack_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.03 * S, 0.16 * S, 0.008 * S, 1, 2.5)), matChrome);
    jackFoot.position.set(0, 0.018 * S, L.hitchTipZ - 0.14 * S);
    const jackCrank = makeMesh('tongue_jack_crank', makeRoundedBox(0.18 * S, 0.03 * S, 0.04 * S, 0.008 * S, 1, 2.5), matChrome);
    jackCrank.position.set(0.06 * S, L.groundClearance + 0.22 * S, L.hitchTipZ - 0.14 * S);
    chassisPivot.add(coupler, jackPost, jackFoot, jackCrank);

    // Twin Watertight LP Propane Cylinders + Aluminum Shroud
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.86, 0], [L.rTank, 0.04 * S], [L.rTank, 0.38 * S],
        [L.rTank * 0.72, 0.46 * S], [L.rTank * 0.28, 0.47 * S], [L.rTank * 0.28, 0.54 * S], [0, 0.54 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`lp_propane_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matTank);
        tank.position.set(sgn * 0.17 * S, tongueY + 0.03 * S, L.halfL + 0.24 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    const tankShroud = makeMesh('lp_tank_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.44 * S, 0.34 * S, 0.06 * S, 2, 2.3)), matChrome);
    tankShroud.position.set(0, tongueY + 0.26 * S, L.halfL + 0.23 * S);
    const rockGuard = makeMesh('front_rock_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.46 * S, 0.08 * S, 0.03 * S, 2, 2.4)), matChrome);
    rockGuard.position.set(0, L.beltlineY + 0.06 * S, L.halfL - 0.04 * S);
    chassisPivot.add(tankShroud, rockGuard);

    // 6. Panoramic Front & Rear Wrap Windows + Side Lounge Windows
    const frontWinFrame = makeMesh('front_window_frame', makeRecessedPanel(1.36 * S, 0.56 * S, 0.10 * S, 0.036 * S, 0.045 * S, 0.012 * S), matSteel);
    frontWinFrame.position.set(0, L.beltlineY + 0.58 * S, L.halfL * 0.90);
    frontWinFrame.rotation.x = -0.18;
    const frontWinGlass = makeMesh('front_window_glass', makeRoundedBox(1.26 * S, 0.48 * S, 0.025 * S, 0.012 * S, 1, 2.6), matGlass, false);
    frontWinGlass.position.set(0, L.beltlineY + 0.58 * S, L.halfL * 0.905);
    frontWinGlass.rotation.x = -0.18;
    chassisPivot.add(frontWinFrame, frontWinGlass);

    for (const sgn of [-1, 1]) {
        const cornerWin = makeMesh(`front_corner_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 0.46 * S, 0.04 * S, 0.014 * S, 1, 2.5), matGlass, false);
        cornerWin.position.set(sgn * 0.78 * S, L.beltlineY + 0.56 * S, L.halfL * 0.83);
        cornerWin.rotation.y = sgn * 0.72;
        chassisPivot.add(cornerWin);
    }

    const rearWinFrame = makeMesh('rear_window_frame', makeRecessedPanel(1.32 * S, 0.54 * S, 0.10 * S, 0.036 * S, 0.045 * S, 0.012 * S), matSteel);
    rearWinFrame.position.set(0, L.beltlineY + 0.58 * S, -L.halfL * 0.90);
    rearWinFrame.rotation.y = Math.PI;
    rearWinFrame.rotation.x = -0.18;
    const rearWinGlass = makeMesh('rear_window_glass', makeRoundedBox(1.22 * S, 0.46 * S, 0.025 * S, 0.012 * S, 1, 2.6), matGlass, false);
    rearWinGlass.position.set(0, L.beltlineY + 0.58 * S, -L.halfL * 0.905);
    rearWinGlass.rotation.y = Math.PI;
    rearWinGlass.rotation.x = -0.18;
    const rearVisor = makeMesh('rear_window_visor', bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.06 * S, 0.16 * S, 0.015 * S, 2, 2.5)), matChrome);
    rearVisor.position.set(0, L.beltlineY + 0.88 * S, -L.halfL * 0.91);
    chassisPivot.add(rearWinFrame, rearWinGlass, rearVisor);

    // Street Side (+X) Dual Lounge Windows + Utility Hatch; Curbside (-X) Rear Window
    const sideWinSpec = [
        { name: 'street_win_front', x: L.halfW - 0.02 * S, z: 0.72 * S, len: 1.06 * S, face: '+x' },
        { name: 'street_win_rear', x: L.halfW - 0.02 * S, z: -0.78 * S, len: 0.98 * S, face: '+x' },
        { name: 'curb_win_rear', x: -L.halfW + 0.02 * S, z: -0.78 * S, len: 1.08 * S, face: '-x' }
    ];
    for (const sw of sideWinSpec) {
        const sgn = sw.face === '+x' ? 1 : -1;
        const wf = makeMesh(`${sw.name}_frame`, makeRecessedPanel(0.08 * S, 0.56 * S, sw.len, 0.032 * S, 0.036 * S, 0.010 * S, { upAxis: sw.face }), matSteel);
        wf.position.set(sw.x, L.beltlineY + 0.52 * S, sw.z);
        const wg = makeMesh(`${sw.name}_glass`, makeRoundedBox(0.022 * S, 0.48 * S, sw.len - 0.08 * S, 0.010 * S, 1, 2.6), matGlass, false);
        wg.position.set(sw.x + sgn * 0.018 * S, L.beltlineY + 0.52 * S, sw.z);
        chassisPivot.add(wf, wg);
    }

    const utilHatch = makeMesh('street_utility_hatch', makeRecessedPanel(0.06 * S, 0.28 * S, 0.36 * S, 0.024 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' }), matChrome);
    utilHatch.position.set(L.halfW - 0.01 * S, L.groundClearance + 0.28 * S, -1.28 * S);
    chassisPivot.add(utilHatch);

    // 7. Curbside (-X) Recessed Entry Alcove, Interior Cabin Peek, Articulated Porthole Door & Fold-Out Step
    const doorW = L.doorFrontZ - L.doorRearZ;
    const doorH = L.doorTopY - L.doorBotY;
    const doorCenterZ = (L.doorFrontZ + L.doorRearZ) * 0.5;
    const doorCenterY = (L.doorBotY + L.doorTopY) * 0.5;

    const entryAlcove = markNamedPart(makeMesh('curb_entry_alcove', makeRecessedPanel(0.22 * S, doorH, doorW, 0.045 * S, 0.16 * S, 0.012 * S, { upAxis: '-x' }), matSteel));
    entryAlcove.position.set(-L.halfW + 0.09 * S, doorCenterY, doorCenterZ);
    const cabinCabinet = makeMesh('cabin_interior_cabinet', makeRoundedBox(0.14 * S, 0.62 * S, doorW * 0.72, 0.016 * S, 1, 2.4), matWood);
    cabinCabinet.position.set(-L.halfW + 0.18 * S, L.doorBotY + 0.34 * S, doorCenterZ);
    const cabinFloor = makeMesh('cabin_interior_threshold', makeRoundedBox(0.20 * S, 0.04 * S, doorW * 0.88, 0.008 * S, 1, 2.5), matChrome);
    cabinFloor.position.set(-L.halfW + 0.08 * S, L.doorBotY + 0.02 * S, doorCenterZ);
    chassisPivot.add(entryAlcove, cabinCabinet, cabinFloor);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', chassisPivot, [-L.halfW - 0.008 * S, doorCenterY, L.doorFrontZ], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 110] }
    }));
    const doorRHost = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * 1.35, 0] });
    const doorLeaf = makeMesh('entry_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, doorH - 0.04 * S, doorW - 0.03 * S, 0.038 * S, 2, 2.2)), matShell);
    doorLeaf.position.set(0, 0, -doorW * 0.5);
    const doorTrim = makeMesh('entry_door_stripe', makeRoundedBox(0.018 * S, 0.075 * S, doorW - 0.08 * S, 0.006 * S, 1, 2.5), matStripe);
    doorTrim.position.set(-0.028 * S, L.beltlineY + 0.075 * S - doorCenterY, -doorW * 0.5);
    const doorHandle = makeMesh('entry_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.14 * S, 0.08 * S, 0.010 * S, 1, 2.5)), matChrome);
    doorHandle.position.set(-0.038 * S, -0.06 * S, -doorW + 0.11 * S);

    const portRingGeo = new THREE.TorusGeometry(L.rPort, 0.020 * S, 8, 18);
    portRingGeo.rotateY(Math.PI * 0.5);
    const portRing = makeMesh('entry_door_porthole_ring', portRingGeo, matChrome);
    portRing.position.set(-0.030 * S, 0.34 * S, -doorW * 0.5);
    portRingGeo.dispose();

    const portGlassGeo = makeLatheProfile([[0, -0.012 * S], [L.rPort * 0.92, -0.012 * S], [L.rPort * 0.92, 0.012 * S], [0, 0.012 * S]], 16);
    portGlassGeo.rotateZ(Math.PI * 0.5);
    const portGlass = makeMesh('entry_door_porthole_glass', portGlassGeo, matGlass, false);
    portGlass.position.set(-0.026 * S, 0.34 * S, -doorW * 0.5);
    portGlassGeo.dispose();
    doorRHost.add(doorLeaf, doorTrim, doorHandle, portRing, portGlass);

    // Fold-out Aluminum Entry Step (deploys with openAmount)
    const stepPivot = markNamedPart(mountPivotAtLocal('step_pivot', chassisPivot, [-L.halfW + 0.02 * S, L.groundClearance + 0.03 * S, doorCenterZ], {
        role: 'entry_step', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-95, 0] }
    }));
    const stepHost = makeOffsetGroup(stepPivot, 'step_offset', { rot: [0, 0, -(1 - openAmount) * 1.48] });
    const stepTread = makeMesh('entry_step_tread', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.035 * S, doorW * 0.82, 0.008 * S, 1, 2.5)), matChrome);
    stepTread.position.set(-0.14 * S, -0.06 * S, 0);
    stepHost.add(stepTread);

    // Glowing Curbside Porch Light
    const porchBezel = makeMesh('porch_light_bezel', makeRoundedBox(0.05 * S, 0.13 * S, 0.18 * S, 0.016 * S, 1, 2.5), matChrome);
    porchBezel.position.set(-L.halfW - 0.012 * S, L.doorTopY - 0.14 * S, L.doorFrontZ + 0.18 * S);
    const porchLens = makeMesh('porch_light_lens', makeRoundedBox(0.03 * S, 0.08 * S, 0.13 * S, 0.010 * S, 1, 2.6), matPorchLight, false);
    porchLens.position.set(-L.halfW - 0.032 * S, L.doorTopY - 0.14 * S, L.doorFrontZ + 0.18 * S);
    chassisPivot.add(porchBezel, porchLens);

    // 8. Retractable Curbside Patio Awning (Hero Asymmetry & Structure Knob)
    if (hasAwning) {
        const awningLen = L.length * 0.56;
        const awningZ = -0.08 * S;
        const cassetteGeo = makeLatheProfile([[0, -awningLen * 0.5], [0.055 * S, -awningLen * 0.5], [0.055 * S, awningLen * 0.5], [0, awningLen * 0.5]], 12);
        cassetteGeo.rotateX(Math.PI * 0.5);
        const cassette = markNamedPart(makeMesh('awning_cassette', cassetteGeo, matChrome));
        cassette.position.set(-L.halfW + 0.18 * S, L.roofY - 0.24 * S, awningZ);
        chassisPivot.add(cassette);
        cassetteGeo.dispose();

        const awningPivot = markNamedPart(mountPivotAtLocal('awning_pivot', chassisPivot, [-L.halfW + 0.14 * S, L.roofY - 0.24 * S, awningZ], {
            role: 'awning_deploy', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-35, 10] }
        }));
        const awningHost = makeOffsetGroup(awningPivot, 'awning_offset', { rot: [0, 0, -0.18] });
        const canopyGeo = makeSubdividedSheet(awningLen, 1.02 * S, 0.022 * S, {
            segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.0, pleatAmp: 0.010 * S, pleatCount: 7, centered: false
        });
        canopyGeo.rotateY(-Math.PI * 0.5);
        canopyGeo.rotateZ(-Math.PI * 0.5);
        const canopy = makeMesh('awning_canopy', canopyGeo, matAwning);
        canopy.position.set(0, 0, 0);
        const valence = makeMesh('awning_valence_stripe', makeRoundedBox(0.025 * S, 0.11 * S, awningLen, 0.008 * S, 1, 2.5), matStripe);
        valence.position.set(-1.02 * S, -0.05 * S, 0);
        awningHost.add(canopy, valence);
        canopyGeo.dispose();

        for (const zOff of [-awningLen * 0.44, awningLen * 0.44]) {
            makeStrutBetween(
                `awning_arm_${zOff > 0 ? 'f' : 'r'}`,
                [-L.halfW + 0.01 * S, L.beltlineY + 0.06 * S, awningZ + zOff],
                [-L.halfW - 0.78 * S, L.roofY - 0.42 * S, awningZ + zOff],
                0.018 * S, matChrome, { parent: chassisPivot }
            );
        }
    }

    // 9. Top-Down Roof Array: Aerodynamic A/C Unit, Twin Solar Panels, Vent Dome & Antenna
    const acShroud = markNamedPart(makeMesh('roof_ac_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.96 * S, 0.075 * S, 2, 2.2)), matTank));
    acShroud.position.set(0, L.roofY + 0.09 * S, -0.18 * S);
    const acVent = makeMesh('roof_ac_intake', makeRecessedPanel(0.46 * S, 0.12 * S, 0.08 * S, 0.018 * S, 0.03 * S, 0.006 * S), matSteel);
    acVent.position.set(0, L.roofY + 0.09 * S, 0.30 * S);
    chassisPivot.add(acShroud, acVent);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sp = makeMesh(`roof_solar_panel_${tag}`, makeRoundedBox(0.54 * S, 0.036 * S, 0.94 * S, 0.008 * S, 1, 2.5), matSteel);
        sp.position.set(sgn * 0.34 * S, L.roofY + 0.032 * S, 0.96 * S);
        chassisPivot.add(sp);
        mountSurfaceDecal(`decal_solar_${tag}`, sp, matSolarDecal, [0.48 * S, 0.88 * S], { face: '+y', surfaceOffset: 0.0045 });
    }

    const ventDome = makeMesh('roof_vent_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.11 * S, 0.40 * S, 0.04 * S, 2, 2.3)), matChrome);
    ventDome.position.set(0, L.roofY + 0.035 * S, -1.12 * S);
    const antennaBase = makeMesh('roof_antenna_base', makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5), matSteel);
    antennaBase.position.set(0.38 * S, L.roofY - 0.01 * S, -1.06 * S);
    makeStrutBetween('roof_antenna_mast', [0.38 * S, L.roofY, -1.06 * S], [0.40 * S, L.roofY + 0.56 * S, -1.16 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(ventDome, antennaBase);

    // 10. Rear Fascia: Chrome Bumper, Spare Tire Housing, License Plate, Taillights & Clearance Markers
    const rearBumper = markNamedPart(makeMesh('rear_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.16 * S, 0.24 * S, 0.04 * S, 2, 2.3)), matChrome));
    rearBumper.position.set(0, L.groundClearance + 0.09 * S, -L.halfL + 0.02 * S);
    const spareCoverGeo = makeLatheProfile([[0, -0.11 * S], [L.rSpare * 0.94, -0.11 * S], [L.rSpare, -0.06 * S], [L.rSpare, 0.06 * S], [L.rSpare * 0.88, 0.11 * S], [0, 0.11 * S]], 18);
    spareCoverGeo.rotateX(Math.PI * 0.5);
    const spareCover = makeMesh('rear_spare_housing', spareCoverGeo, matChrome);
    spareCover.position.set(0, L.beltlineY - 0.06 * S, -L.halfL - 0.02 * S);
    spareCoverGeo.dispose();

    const plateHost = makeMesh('rear_plate_backing', makeRoundedBox(0.34 * S, 0.18 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
    plateHost.position.set(0, L.groundClearance + 0.24 * S, -L.halfL - 0.06 * S);
    chassisPivot.add(rearBumper, spareCover, plateHost);
    mountSurfaceDecal('decal_license_plate', plateHost, matPlateDecal, [0.31 * S, 0.16 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRoundedBox(0.14 * S, 0.28 * S, 0.06 * S, 0.022 * S, 2, 2.4), matChrome);
        tlPod.position.set(sgn * 0.72 * S, L.beltlineY - 0.10 * S, -L.halfL + 0.04 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.09 * S, 0.22 * S, 0.03 * S, 0.012 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.10 * S, -L.halfL + 0.005 * S);

        const stabJack = makeMesh(`rear_stabilizer_jack_${tag}`, makeRoundedBox(0.06 * S, 0.22 * S, 0.06 * S, 0.010 * S, 1, 2.5), matSteel);
        stabJack.position.set(sgn * 0.78 * S, L.groundClearance - 0.10 * S, -L.halfL + 0.36 * S);

        const frontMarker = makeMesh(`front_amber_marker_${tag}`, makeRoundedBox(0.09 * S, 0.045 * S, 0.04 * S, 0.010 * S, 1, 2.5), matAmberMarker, false);
        frontMarker.position.set(sgn * 0.56 * S, L.roofY - 0.32 * S, L.halfL * 0.90);
        const rearMarker = makeMesh(`rear_red_marker_${tag}`, makeRoundedBox(0.09 * S, 0.045 * S, 0.04 * S, 0.010 * S, 1, 2.5), matTailLight, false);
        rearMarker.position.set(sgn * 0.56 * S, L.roofY - 0.32 * S, -L.halfL * 0.90);
        const sideMarker = makeMesh(`side_amber_marker_${tag}`, makeRoundedBox(0.035 * S, 0.045 * S, 0.10 * S, 0.010 * S, 1, 2.5), matAmberMarker, false);
        sideMarker.position.set(sgn * (L.halfW + 0.015 * S), L.groundClearance + 0.18 * S, L.halfL * 0.58);
        chassisPivot.add(tlPod, tlLens, stabJack, frontMarker, rearMarker, sideMarker);
    }

    // 11. Single or Tandem Axle Wheels, Steel Axle Shafts & Sculpted Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.036 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleLabels = L.isTandem ? ['f', 'r'] : ['r'];
    for (let idx = 0; idx < axleZs.length; idx++) {
        const zPos = axleZs[idx];
        const aTag = axleLabels[idx];
        makeStrutBetween(`axle_shaft_${aTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${aTag}${side}`, flareGeo, matChrome);
            flare.position.set(sgn * (L.halfW + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const wPivot = mountPivotAtLocal(`wheel_${aTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${aTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 12. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.32 * S, L.groundClearance + 0.52 * S, 0.78 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.groundClearance + 0.52 * S, -0.92 * S], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('top_stack', chassisPivot, [0, L.roofY + 0.06 * S, 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_trailer_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tow_tongue', type: 'box', parentNode: chassisPivot,
        center: [0, tongueY + 0.16 * S, L.halfL + 0.42 * S],
        halfExtents: [0.46 * S, 0.28 * S, 0.46 * S],
        layer: 'vehicle'
    });

    const metricWheelbase = L.isTandem ? (L.tandemHalfSpan * 2) : Math.abs(L.hitchTipZ - L.axleCenterZ);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number(metricWheelbase.toFixed(4))
        }
    });
}