// Asset: fabric_loveseat | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'fabric_loveseat',
    name: 'Fabric Loveseat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_two', 'lounge_sofa', 'cozy_interior'],
    sceneTags: ['loveseat', 'sofa', 'couch', 'fabric', 'seating', 'lounge', 'living_room', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_walnut', options: ['sage_walnut', 'terracotta_oak', 'slate_birch', 'cream_boucle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.36, max: 1.76, step: 0.10 },
        hasThrowPillows: { type: 'boolean', group: 'structure', default: true },
        hasTuftedBack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Walnut Loveseat', values: { colorway: 'sage_walnut', accentColor: '', widthSpan: 1.56, hasThrowPillows: true, hasTuftedBack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Loveseat', values: { colorway: 'slate_birch', accentColor: '', widthSpan: 1.36, hasThrowPillows: false, hasTuftedBack: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Terracotta Lounge', values: { colorway: 'terracotta_oak', accentColor: '', widthSpan: 1.76, hasThrowPillows: true, hasTuftedBack: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Evening Boucle', values: { colorway: 'cream_boucle', accentColor: '#FF9E2C', widthSpan: 1.56, hasThrowPillows: true, hasTuftedBack: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tufted Mid-Century', values: { colorway: 'terracotta_oak', accentColor: '#2F6FD6', widthSpan: 1.46, hasThrowPillows: false, hasTuftedBack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_coffee_table', 'tufted_fabric_armchair', 'midcentury_floor_lamp', 'woven_area_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_walnut', 'terracotta_oak', 'slate_birch', 'cream_boucle'], 'sage_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.36, 1.76, 1.56);
    const hasThrowPillows = options.hasThrowPillows !== undefined ? Boolean(options.hasThrowPillows) : true;
    const hasTuftedBack = options.hasTuftedBack !== undefined ? Boolean(options.hasTuftedBack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasThrowPillows, hasTuftedBack, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_walnut: { fabric: '#6E8573', piping: '#54695A', wood: '#7A4F2B', brass: '#D4A24C', accent: '#E6B87A', button: '#4D6153', glow: '#FF9E2C' },
        terracotta_oak: { fabric: '#B8624B', piping: '#944A37', wood: '#9C6B3F', brass: '#D4A24C', accent: '#E8D6BC', button: '#85402E', glow: '#FF9E2C' },
        slate_birch: { fabric: '#4E5D6C', piping: '#3A4652', wood: '#C9A87E', brass: '#B8C4D0', accent: '#D89A56', button: '#34404C', glow: '#FFE099' },
        cream_boucle: { fabric: '#E8DFD1', piping: '#CFC3B0', wood: '#6E4726', brass: '#D4A24C', accent: '#6B8A7A', button: '#BFB29E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_walnut;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.25);

    const L = strictLayout({
        S,
        totalW: widthSpan * S,
        totalD: 0.86 * S,
        legH: 0.18 * S,
        apronH: 0.095 * S,
        deckY: 0.275 * S,
        seatCushionH: 0.175 * S,
        seatH: 0.45 * S,
        armW: 0.145 * S,
        armH: 0.64 * S,
        armD: 0.82 * S,
        backH: 0.84 * S,
        backThick: 0.145 * S,
        innerW: (widthSpan - 0.29) * S,
        seatD: 0.65 * S,
        cushionGap: 0.014 * S,
        seatCenterX: ((widthSpan - 0.29) * 0.25) * S,
        seatCenterZ: 0.065 * S,
        backZ: -0.345 * S,
        frontApronZ: 0.355 * S,
        rearApronZ: -0.375 * S,
        rLegTop: 0.028 * S,
        rLegBot: 0.017 * S,
        rPiping: 0.008 * S,
        rButton: 0.016 * S,
        rBolt: 0.009 * S
    });

    const matFabric = makeMat('mat_loveseat_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.65,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPiping = makeMat('mat_loveseat_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'cloth', normalScale: 0.50, aoMode: 'warm'
    });
    const matAccent = makeMat('mat_loveseat_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.60, aoMode: 'warm'
    });
    const matWood = makeMat('mat_loveseat_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.48, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_loveseat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matButton = makeMat('mat_loveseat_button', 'secondary_trim', {
        color: pal.button, roughness: 0.62, metalness: 0.04
    });
    const matGlide = makeMat('mat_loveseat_glide', 'secondary_trim', {
        color: '#2C3036', roughness: 0.90, metalness: 0.0, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_loveseat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMakerDecal = makeCanvasDecal('decal_loveseat_maker', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2D399';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NORD', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('EST. 1968 · HANDCRAFTED', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_walnut;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_loveseat_fabric) matByName.mat_loveseat_fabric.color.set(p.fabric);
        if (matByName.mat_loveseat_piping) matByName.mat_loveseat_piping.color.set(p.piping);
        if (matByName.mat_loveseat_accent) matByName.mat_loveseat_accent.color.set(aHex);
        if (matByName.mat_loveseat_wood) matByName.mat_loveseat_wood.color.set(p.wood);
        if (matByName.mat_loveseat_brass) matByName.mat_loveseat_brass.color.set(p.brass);
        if (matByName.mat_loveseat_button) matByName.mat_loveseat_button.color.set(p.button);
        if (matByName.mat_loveseat_glow) {
            matByName.mat_loveseat_glow.color.set(gHex);
            setDayEmissive(matByName.mat_loveseat_glow, gHex, 0.06);
            setNightEmissive(matByName.mat_loveseat_glow, gHex, 1.35);
        }
    });

    // 1. Exposed Mid-Century Wood Plinth & Perimeter Apron Frame
    const apronY = L.legH + L.apronH * 0.5;
    const apronW = L.totalW - 0.04 * S;
    const apronD = L.totalD - 0.08 * S;
    const railThick = 0.042 * S;

    const frontRail = markNamedPart(makeMesh('loveseat_apron_front', bakeConvexEdgeHighlight(makeRoundedBox(apronW, L.apronH, railThick, 0.010 * S, 2, 2.5)), matWood));
    frontRail.position.set(0, apronY, L.frontApronZ);
    const rearRail = markNamedPart(makeMesh('loveseat_apron_rear', bakeConvexEdgeHighlight(makeRoundedBox(apronW, L.apronH, railThick, 0.010 * S, 2, 2.5)), matWood));
    rearRail.position.set(0, apronY, L.rearApronZ);
    animGroup.add(frontRail, rearRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = makeMesh(`loveseat_apron_side_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.apronH, apronD - 0.03 * S, 0.010 * S, 2, 2.5)), matWood);
        sideRail.position.set(sgn * (apronW * 0.5 - railThick * 0.5), apronY, -0.01 * S);
        animGroup.add(sideRail);
    }

    const centerBeam = makeMesh('loveseat_center_beam', makeRoundedBox(0.055 * S, L.apronH * 0.72, apronD - 0.06 * S, 0.008 * S, 1, 2.5), matWood);
    centerBeam.position.set(0, apronY - 0.006 * S, -0.01 * S);
    animGroup.add(centerBeam);

    // Subtle localized under-apron LED diffuser strip (night_or_state ambient glow)
    const underLedHousing = makeMesh('loveseat_led_housing', makeRoundedBox(apronW * 0.62, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6), matGlide);
    underLedHousing.position.set(0, L.legH - 0.004 * S, L.frontApronZ - 0.035 * S);
    const underLedStrip = makeMesh('loveseat_under_led', makeRoundedBox(apronW * 0.58, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlow, false);
    underLedStrip.position.set(0, L.legH - 0.010 * S, L.frontApronZ - 0.035 * S);
    animGroup.add(underLedHousing, underLedStrip);

    // 2. Turned Splayed Walnut Legs, Brass Ferrules, Rubber Glides & Corner Bolts
    const legSeg = lodSeg(12, 8);
    const legBodyLen = L.legH + 0.028 * S;
    const legGeo = makeLatheProfile([
        [0, 0.048 * S],
        [L.rLegBot * 1.06, 0.048 * S],
        [L.rLegBot * 1.18, 0.095 * S],
        [L.rLegTop, legBodyLen],
        [0, legBodyLen]
    ], legSeg);
    const ferruleGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rLegBot * 0.94, 0.008 * S],
        [L.rLegBot * 1.12, 0.054 * S],
        [0, 0.054 * S]
    ], legSeg);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 0.86, 0.002 * S],
        [L.rLegBot * 0.96, 0.010 * S],
        [0, 0.010 * S]
    ], legSeg);
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

    const legXOff = apronW * 0.5 - 0.075 * S;
    const legZF = L.frontApronZ - 0.045 * S;
    const legZB = L.rearApronZ + 0.045 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const topX = sx * legXOff;
            const topZ = sz > 0 ? legZF : legZB;
            const footX = topX + sx * 0.022 * S;
            const footZ = topZ + sz * 0.018 * S;
            const dx = topX - footX;
            const dz = topZ - footZ;
            const legGroup = new THREE.Group();
            legGroup.name = `loveseat_leg_asm_${tag}`;
            legGroup.position.set(footX, 0, footZ);
            legGroup.rotation.set(-Math.atan2(dz, L.legH), 0, Math.atan2(dx, L.legH));

            const legMesh = markNamedPart(makeMesh(`loveseat_leg_${tag}`, legGeo, matWood));
            const ferMesh = makeMesh(`loveseat_ferrule_${tag}`, ferruleGeo, matBrass);
            const glideMesh = makeMesh(`loveseat_glide_${tag}`, glideGeo, matGlide);
            legGroup.add(legMesh, ferMesh, glideMesh);
            animGroup.add(legGroup);

            // Chunky brass structural carriage bolt on outer side rail above leg
            const bolt = makeMesh(`loveseat_bolt_${tag}`, boltGeo, matBrass);
            bolt.scale.set(0.55, 1.0, 1.0);
            bolt.position.set(sx * (apronW * 0.5 + 0.002 * S), apronY, topZ);
            animGroup.add(bolt);
        }
        // Subtle recessed under-stretcher linking front & rear legs on each side for frame continuity
        const sxTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `loveseat_side_stretcher_${sxTag}`,
            [sx * (legXOff + 0.004 * S), L.legH - 0.022 * S, legZB],
            [sx * (legXOff + 0.004 * S), L.legH - 0.022 * S, legZF],
            0.013 * S, matWood, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose(); ferruleGeo.dispose(); glideGeo.dispose(); boltGeo.dispose();

    // 3. Upholstered Base Deck, Sculpted Armrests & Reclined Backrest Shell
    const deckH = 0.068 * S;
    const baseDeck = markNamedPart(makeMesh('loveseat_base_deck', makeRoundedBox(L.innerW + 0.04 * S, deckH, L.totalD - 0.14 * S, 0.022 * S, 2, smoothVal), matFabric));
    baseDeck.position.set(0, L.deckY + deckH * 0.22, 0.01 * S);
    animGroup.add(baseDeck);

    // Sculpted Track/Roll Armrests (+X Left, -X Right)
    const armBodyH = L.armH - L.deckY + 0.025 * S;
    const armY = L.deckY + armBodyH * 0.5 - 0.020 * S;
    const armX = L.totalW * 0.5 - L.armW * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armMesh = markNamedPart(makeMesh(`loveseat_arm_${tag}`, makeRoundedBox(L.armW, armBodyH, L.armD, 0.048 * S, 3, 2.2), matFabric));
        armMesh.position.set(sgn * armX, armY, -0.015 * S);
        animGroup.add(armMesh);

        // Soft top bolster roll along armrest crest
        const bolsterGeo = makeTaperedTube(
            [
                [sgn * armX, L.armH - 0.020 * S, -L.armD * 0.44 - 0.015 * S],
                [sgn * armX, L.armH - 0.012 * S, -0.015 * S],
                [sgn * armX, L.armH - 0.022 * S, L.armD * 0.43 - 0.015 * S]
            ],
            [0.056 * S, 0.062 * S, 0.054 * S],
            lodSeg(10, 6), lodSeg(10, 6), { capEnds: true }
        );
        const bolster = makeMesh(`loveseat_arm_bolster_${tag}`, bolsterGeo, matFabric);
        animGroup.add(bolster);

        // Decorative front-face piping loop on each armrest
        const frontArmTrim = makeMesh(`loveseat_arm_front_trim_${tag}`, makeRoundedBox(L.armW * 0.66, armBodyH * 0.72, 0.022 * S, 0.010 * S, 2, 2.4), matPiping);
        frontArmTrim.position.set(sgn * armX, armY - 0.005 * S, L.armD * 0.5 - 0.022 * S);
        animGroup.add(frontArmTrim);
    }

    // Backrest Structural Shell (reclined cleanly, spanning between arms)
    const backBodyH = L.backH - L.deckY + 0.02 * S;
    const backShellY = L.deckY + backBodyH * 0.5 - 0.015 * S;
    const backShell = markNamedPart(makeMesh('loveseat_back_shell', makeRoundedBox(L.totalW - 0.03 * S, backBodyH, L.backThick, 0.046 * S, 3, 2.25), matFabric));
    backShell.position.set(0, backShellY, L.backZ);
    backShell.rotation.x = -0.14;
    animGroup.add(backShell);

    // Back-3/4 Polish: Recessed rear upholstery panel + vertical walnut batten ribs + brass maker's plaque
    const rearPanelW = L.totalW - 0.24 * S;
    const rearPanelH = backBodyH * 0.64;
    const rearPanel = markNamedPart(makeMesh('loveseat_rear_panel', makeRecessedPanel(rearPanelW, rearPanelH, 0.032 * S, 0.036 * S, 0.018 * S, 0.008 * S), matPiping));
    rearPanel.rotation.set(0.14, Math.PI, 0);
    rearPanel.position.set(0, backShellY + 0.02 * S, L.backZ - L.backThick * 0.48);
    animGroup.add(rearPanel);

    for (const bx of [-rearPanelW * 0.28, 0, rearPanelW * 0.28]) {
        const batten = makeMesh(`loveseat_rear_batten_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, rearPanelH * 0.82, 0.018 * S, 0.006 * S, 1, 2.5), matWood);
        batten.position.set(bx, backShellY + 0.02 * S, L.backZ - L.backThick * 0.54);
        batten.rotation.x = -0.14;
        animGroup.add(batten);
    }

    const makerPlaque = makeMesh('loveseat_rear_plaque', makeRoundedBox(0.13 * S, 0.058 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
    makerPlaque.position.set(0, apronY, L.rearApronZ - railThick * 0.5 - 0.004 * S);
    animGroup.add(makerPlaque);
    mountSurfaceDecal('loveseat_maker_decal', makerPlaque, matMakerDecal, [0.112 * S, 0.046 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Plump Twin Seat Cushions & Piping Welts
    const singleSeatW = (L.innerW - L.cushionGap) * 0.5;
    const seatY = L.deckY + L.seatCushionH * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (singleSeatW * 0.5 + L.cushionGap * 0.5);
        const tiltJitter = (rand() - 0.5) * 0.018;

        const seatCush = markNamedPart(makeMesh(`loveseat_seat_cushion_${tag}`, makeRoundedBox(singleSeatW, L.seatCushionH, L.seatD, 0.052 * S, 3, 2.12), matFabric));
        seatCush.position.set(cx, seatY, L.seatCenterZ);
        seatCush.rotation.set(0.015, tiltJitter, 0);
        animGroup.add(seatCush);

        // Front upper & lower corded piping strips on each seat cushion
        const pipeHalfW = singleSeatW * 0.44;
        const pipeFrontZ = L.seatCenterZ + L.seatD * 0.5 - 0.016 * S;
        const topPipeGeo = makeTaperedTube(
            [
                [cx - pipeHalfW, L.seatH - 0.022 * S, pipeFrontZ],
                [cx, L.seatH - 0.016 * S, pipeFrontZ + 0.006 * S],
                [cx + pipeHalfW, L.seatH - 0.022 * S, pipeFrontZ]
            ],
            L.rPiping, lodSeg(10, 6), 6, { capEnds: true }
        );
        const topPipe = makeMesh(`loveseat_seat_piping_${tag}`, topPipeGeo, matPiping);
        animGroup.add(topPipe);
    }

    // 5. Plump Twin Back Cushions (+ Optional Tufted Buttons & Lumbar Bolster Seam)
    const backCushW = singleSeatW * 0.98;
    const backCushH = 0.41 * S;
    const backCushD = 0.175 * S;
    const backCushY = L.seatH + backCushH * 0.43;
    const backCushZ = -0.215 * S;
    const tuftGeo = new THREE.SphereGeometry(L.rButton, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (singleSeatW * 0.5 + L.cushionGap * 0.5);
        const backCush = markNamedPart(makeMesh(`loveseat_back_cushion_${tag}`, makeRoundedBox(backCushW, backCushH, backCushD, 0.058 * S, 3, 2.12), matFabric));
        backCush.position.set(cx, backCushY, backCushZ);
        backCush.rotation.set(-0.20, sgn * -0.025, 0);
        animGroup.add(backCush);

        if (hasTuftedBack) {
            // 3 tufted upholstery buttons embedded along the middle row of each back cushion
            const btnOffsets = [-backCushW * 0.26, 0, backCushW * 0.26];
            for (const [bi, bx] of btnOffsets.entries()) {
                const btn = makeMesh(`loveseat_tuft_btn_${tag}_${bi + 1}`, tuftGeo, matButton);
                btn.scale.set(1.0, 1.0, 0.52);
                btn.position.set(cx + bx, backCushY + 0.018 * S, backCushZ + backCushD * 0.48);
                btn.rotation.x = -0.20;
                animGroup.add(btn);
            }

            // Sculpted horizontal lumbar welt cord beneath the tufted buttons
            const weltGeo = makeTaperedTube(
                [
                    [cx - backCushW * 0.41, backCushY - 0.088 * S, backCushZ + backCushD * 0.45],
                    [cx, backCushY - 0.082 * S, backCushZ + backCushD * 0.49],
                    [cx + backCushW * 0.41, backCushY - 0.088 * S, backCushZ + backCushD * 0.45]
                ],
                L.rPiping * 0.9, lodSeg(8, 6), 6, { capEnds: true }
            );
            const welt = makeMesh(`loveseat_back_welt_${tag}`, weltGeo, matPiping);
            animGroup.add(welt);
        }
    }
    tuftGeo.dispose();

    // 6. Optional Cozy Throw Pillows & Asymmetric Draped Knit Blanket (Structure Knob)
    if (hasThrowPillows) {
        const pillowConfigs = [
            { tag: 'l', x: L.innerW * 0.36, y: L.seatH + 0.145 * S, z: -0.055 * S, w: 0.33 * S, h: 0.31 * S, d: 0.125 * S, rot: [-0.22, -0.52, 0.16] },
            { tag: 'r', x: -L.innerW * 0.37, y: L.seatH + 0.135 * S, z: -0.040 * S, w: 0.30 * S, h: 0.29 * S, d: 0.118 * S, rot: [-0.18, 0.58, -0.14] }
        ];
        for (const pc of pillowConfigs) {
            const pillow = markNamedPart(makeMesh(`loveseat_pillow_${pc.tag}`, makeRoundedBox(pc.w, pc.h, pc.d, 0.048 * S, 3, 2.04), matAccent));
            pillow.position.set(pc.x, pc.y, pc.z);
            pillow.rotation.set(pc.rot[0], pc.rot[1], pc.rot[2]);
            animGroup.add(pillow);

            const pBtn = makeMesh(`loveseat_pillow_btn_${pc.tag}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.008 * S, 1, 2.4), matPiping);
            pBtn.position.set(pc.x, pc.y, pc.z);
            pBtn.rotation.set(pc.rot[0], pc.rot[1], pc.rot[2]);
            pBtn.translateZ(pc.d * 0.47);
            animGroup.add(pBtn);
        }

        // Asymmetric Draped Knit Throw Blanket over the Left (+X) Armrest
        const armOuterX = L.totalW * 0.5 + 0.012 * S;
        const armInnerX = L.innerW * 0.5 - 0.010 * S;
        const blanketZ = 0.085 * S;
        const blanketPath = [
            [armOuterX + 0.004 * S, L.deckY + 0.05 * S, blanketZ],
            [armOuterX + 0.006 * S, L.armH - 0.09 * S, blanketZ],
            [armOuterX - 0.018 * S, L.armH + 0.016 * S, blanketZ],
            [armX, L.armH + 0.036 * S, blanketZ],
            [armInnerX + 0.018 * S, L.armH + 0.010 * S, blanketZ],
            [armInnerX - 0.014 * S, L.seatH + 0.055 * S, blanketZ + 0.012 * S],
            [armInnerX - 0.115 * S, L.seatH + 0.008 * S, blanketZ + 0.035 * S]
        ];
        const blanketProfile = [
            [-0.014 * S, -0.145 * S],
            [0.014 * S, -0.145 * S],
            [0.016 * S, 0.145 * S],
            [-0.016 * S, 0.145 * S]
        ];
        const blanketGeo = makeLoftSurface(
            blanketPath,
            [
                { t: 0.0, profile: blanketProfile, scaleX: 0.85, scaleY: 0.96 },
                { t: 0.25, profile: blanketProfile, scaleX: 1.0, scaleY: 1.0 },
                { t: 0.55, profile: blanketProfile, scaleX: 1.05, scaleY: 1.02 },
                { t: 0.85, profile: blanketProfile, scaleX: 1.0, scaleY: 1.05 },
                { t: 1.0, profile: blanketProfile, scaleX: 0.82, scaleY: 1.08 }
            ],
            { tubularSeg: lodSeg(18, 10), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        const blanketMesh = markNamedPart(makeMesh('loveseat_throw_blanket', blanketGeo, matAccent));
        animGroup.add(blanketMesh);

        // Woven tassel fringes along the outer hem of the throw blanket
        for (let fi = 0; fi < 5; fi++) {
            const fz = blanketZ + (fi - 2) * 0.058 * S;
            const fringe = makeMesh(`loveseat_blanket_fringe_${fi + 1}`, makeRoundedBox(0.016 * S, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.4), matPiping);
            fringe.position.set(armOuterX + 0.005 * S, L.deckY + 0.034 * S, fz);
            fringe.rotation.z = (rand() - 0.5) * 0.08;
            animGroup.add(fringe);
        }
    }

    // 7. Strongly-Bound Ergonomic Seating Sockets
    addSocket('seat_point', animGroup, [0, L.seatH, L.seatCenterZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.seatCenterX, L.seatH, L.seatCenterZ], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });
    addSocket('seat_point_2', animGroup, [-L.seatCenterX, L.seatH, L.seatCenterZ], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });

    // 8. Tight Analytical Colliders (Base/Seat, Backrest, Left & Right Armrests)
    addCollider({
        name: 'col_loveseat_seat', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, 0.02 * S],
        halfExtents: [L.totalW * 0.5, L.seatH * 0.5, L.totalD * 0.46],
        layer: 'prop'
    });
    addCollider({
        name: 'col_loveseat_back', type: 'box', parentNode: animGroup,
        center: [0, (L.seatH + L.backH) * 0.5, L.backZ + 0.04 * S],
        halfExtents: [L.totalW * 0.5, (L.backH - L.seatH) * 0.52, 0.14 * S],
        layer: 'prop'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_loveseat_arm_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgn * armX, (L.seatH + L.armH) * 0.5, -0.015 * S],
            halfExtents: [L.armW * 0.52, (L.armH - L.seatH) * 0.52, L.armD * 0.5],
            layer: 'prop'
        });
    }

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