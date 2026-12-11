// Asset: urban_beach_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (reclining backrest + pull-out beverage tray)
// Style: vinyl_chibi urban rooftop/terrace lounger with Sunbrella-style cushions & optional shade canopy

export const meta = {
    id: 'urban_beach_chair',
    name: 'Urban Beach Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'reclining_backrest', 'openable_drawer', 'urban_beach'],
    sceneTags: ['chair', 'beach_chair', 'lounger', 'urban', 'rooftop', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_teak', options: ['riviera_teak', 'miami_coral', 'concrete_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.74, min: 0.64, max: 0.88, step: 0.06 },
        hasSunCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Riviera Teak Lounger', values: { colorway: 'riviera_teak', accentColor: '', seatWidth: 0.74, hasSunCanopy: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Terrace Chair', values: { colorway: 'concrete_slate', accentColor: '', seatWidth: 0.64, hasSunCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Reclined Cabana', values: { colorway: 'miami_coral', accentColor: '', seatWidth: 0.88, hasSunCanopy: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Rooftop Lounge Night', values: { colorway: 'concrete_slate', accentColor: '#FF9E2C', seatWidth: 0.76, hasSunCanopy: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Sky Coral Deck', values: { colorway: 'miami_coral', accentColor: '#00E5FF', seatWidth: 0.80, hasSunCanopy: false, openAmount: 0.50, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_beach_umbrella', 'rooftop_side_table', 'urban_cooler_box', 'terrace_planter_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_teak', 'miami_coral', 'concrete_slate'], 'riviera_teak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.64, 0.88, 0.74);
    const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSunCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        riviera_teak: {
            frame: '#343B46', wood: '#9C6B3F', fabric: '#2F6FD6', stripe: '#FFF6E5',
            bolster: '#E8DFCF', trim: '#D4A24C', rubber: '#282C33', glow: '#FF9E2C'
        },
        miami_coral: {
            frame: '#EEF3F7', wood: '#C99B6B', fabric: '#E06055', stripe: '#FFF6E5',
            bolster: '#2CB1BC', trim: '#D4A24C', rubber: '#3A414A', glow: '#00E5FF'
        },
        concrete_slate: {
            frame: '#2A2F37', wood: '#6E4F37', fabric: '#4A5D6E', stripe: '#D6DDE5',
            bolster: '#C93B4B', trim: '#B8C4D0', rubber: '#1F2329', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_teak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.84 * S,
        seatY: 0.42 * S,
        railW: 0.046 * S,
        railH: 0.062 * S,
        railY: 0.325 * S,
        railX: (seatWidth * 0.5 + 0.026) * S,
        runnerY: 0.026 * S,
        runnerD: 0.92 * S,
        armY: 0.565 * S,
        armW: 0.072 * S,
        armH: 0.030 * S,
        armD: 0.66 * S,
        cushW: (seatWidth - 0.025) * S,
        cushH: 0.088 * S,
        cushD: 0.78 * S,
        hingeY: 0.365 * S,
        hingeZ: -0.34 * S,
        backH: 0.74 * S,
        backCushW: (seatWidth - 0.04) * S,
        backCushH: 0.64 * S,
        backCushD: 0.082 * S,
        trayW: Math.min(0.42, seatWidth * 0.56) * S,
        trayH: 0.068 * S,
        trayD: 0.34 * S,
        trayY: 0.238 * S,
        trayFrontZ: 0.38 * S,
        trayStroke: 0.24 * S,
        rBolster: 0.068 * S,
        rBolt: 0.015 * S,
        rCup: 0.042 * S
    });

    const matFrame = makeMat('mat_chair_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matBolster = makeMat('mat_chair_bolster', 'cloth_accent', {
        color: pal.bolster, roughness: 0.84, metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_chair_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalStripe = makeCanvasDecal('decal_cabana_stripes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const stripeCount = 5;
        const bandW = w / (stripeCount * 2 + 1);
        ctx.fillStyle = pal.stripe;
        ctx.globalAlpha = 0.88;
        for (let i = 0; i < stripeCount; i++) {
            const x = (i * 2 + 1) * bandW;
            ctx.fillRect(x, h * 0.06, bandW * 0.72, h * 0.88);
        }
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 10]);
        ctx.strokeRect(w * 0.05, h * 0.06, w * 0.90, h * 0.88);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

    const decalBadge = makeCanvasDecal('decal_urban_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242930';
        ctx.fillRect(10, 24, w - 20, h - 48);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 30, w - 32, h - 60);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN CLUB', w * 0.5, h * 0.44, w - 52);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('DECK 04 · EST 2026', w * 0.5, h * 0.66, w - 52);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_teak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_bolster) matByName.mat_chair_bolster.color.set(p.bolster);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.trim);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.16);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // 1. Primary Sled Frame, Side Rails, Legs & Armrests
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.012 * S], [L.rBolt * 0.65, 0.018 * S], [0, 0.018 * S]
    ], 8);
    const padGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.088 * S, 0.005 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;

        const rail = markNamedPart(makeMesh(
            `frame_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.seatD + 0.06 * S, 0.014 * S, 2, smooth)),
            matFrame
        ));
        rail.position.set(rx, L.railY, 0.02 * S);
        animGroup.add(rail);

        const runner = markNamedPart(makeMesh(
            `sled_runner_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, L.runnerD, 0.011 * S, 2, smooth)),
            matFrame
        ));
        runner.position.set(rx, L.runnerY, 0.01 * S);
        animGroup.add(runner);

        for (const sz of [-1, 1]) {
            const pTag = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`foot_pad_${tag}_${pTag}`, padGeo, matRubber);
            pad.position.set(rx, 0.008 * S, sz * (L.runnerD * 0.5 - 0.08 * S));
            animGroup.add(pad);
        }

        // Angled A-frame urban legs connecting rails solidly to floor runners
        makeStrutBetween(
            `leg_front_${tag}`,
            [rx, L.railY - 0.01 * S, 0.30 * S],
            [rx, L.runnerY + 0.006 * S, 0.39 * S],
            [0.020 * S, 0.018 * S], matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `leg_rear_${tag}`,
            [rx, L.railY - 0.01 * S, -0.28 * S],
            [rx, L.runnerY + 0.006 * S, -0.37 * S],
            [0.020 * S, 0.018 * S], matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );

        // Armrest stanchions + sculpted teak armrest top
        makeStrutBetween(
            `arm_post_front_${tag}`,
            [rx, L.railY + 0.018 * S, 0.28 * S],
            [rx, L.armY - 0.008 * S, 0.26 * S],
            0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `arm_post_rear_${tag}`,
            [rx, L.railY + 0.018 * S, -0.22 * S],
            [rx, L.armY - 0.008 * S, -0.26 * S],
            0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );

        const armTop = markNamedPart(makeMesh(
            `armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armD, 0.012 * S, 2, 2.3)),
            matWood
        ));
        armTop.position.set(rx, L.armY, 0.02 * S);
        animGroup.add(armTop);

        // Brass hardware bolts on outer rail face
        for (const bz of [-0.28 * S, 0.30 * S]) {
            const bolt = makeMesh(`rail_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(rx + sgn * (L.railW * 0.5 - 0.002 * S), L.railY, bz);
            animGroup.add(bolt);
        }

        // Localized under-rail ambient LED accent strip (nightMode)
        const ledStrip = makeMesh(`led_strip_${tag}`, makeRoundedBox(0.012 * S, 0.010 * S, L.seatD * 0.58, 0.003 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(rx, L.railY - L.railH * 0.5 - 0.003 * S, 0.02 * S);
        animGroup.add(ledStrip);
    }
    boltGeo.dispose();
    padGeo.dispose();

    // Crossbeams & lower structural stretcher (zero orphaned legs)
    const spanX = L.railX * 2 - L.railW + 0.022 * S;
    const crossFront = makeMesh('frame_cross_front', makeRoundedBox(spanX, 0.044 * S, 0.042 * S, 0.010 * S, 1, 2.5), matFrame);
    crossFront.position.set(0, L.railY - 0.004 * S, 0.38 * S);
    const crossRear = makeMesh('frame_cross_rear', makeRoundedBox(spanX, 0.044 * S, 0.046 * S, 0.010 * S, 1, 2.5), matFrame);
    crossRear.position.set(0, L.railY - 0.004 * S, -0.34 * S);
    const lowStretcher = makeMesh('frame_lower_stretcher', makeRoundedBox(spanX, 0.030 * S, 0.036 * S, 0.008 * S, 1, 2.5), matFrame);
    lowStretcher.position.set(0, 0.145 * S, -0.32 * S);
    animGroup.add(crossFront, crossRear, lowStretcher);

    // 2. Slatted Teak Seat Deck & Plump Quilted Beach Cushion
    const slatCount = 5;
    const slatW = L.seatW + 0.008 * S;
    for (let i = 0; i < slatCount; i++) {
        const u = i / (slatCount - 1);
        const sz = -0.26 * S + u * 0.58 * S;
        const slat = makeMesh(`seat_slat_${i}`, makeRoundedBox(slatW, 0.020 * S, 0.092 * S, 0.006 * S, 1, 2.5), matWood);
        slat.position.set(0, L.railY + L.railH * 0.5 + 0.008 * S, sz);
        animGroup.add(slat);
    }

    const seatCushion = markNamedPart(makeMesh(
        'seat_cushion',
        makeRoundedBox(L.cushW, L.cushH, L.cushD, 0.036 * S, 3, 2.2),
        matFabric
    ));
    seatCushion.position.set(0, L.seatY - L.cushH * 0.5 + 0.022 * S, 0.04 * S);
    animGroup.add(seatCushion);

    const seatPiping = makeMesh(
        'seat_cushion_piping',
        makeRoundedBox(L.cushW + 0.012 * S, 0.016 * S, L.cushD + 0.012 * S, 0.007 * S, 2, 2.3),
        matBolster
    );
    seatPiping.position.set(0, L.seatY - L.cushH * 0.5 + 0.022 * S, 0.04 * S);
    animGroup.add(seatPiping);

    mountSurfaceDecal('decal_seat_stripes', seatCushion, decalStripe, [L.cushW * 0.84, L.cushD * 0.82], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Rear notched ratchet rack for back-3/4 visual engineering detail
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rack = makeMesh(`rear_ratchet_rack_${tag}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.24 * S, 0.005 * S, 1, 2.5), matTrim);
        rack.position.set(sgn * (L.railX - 0.055 * S), L.railY + 0.016 * S, -0.34 * S);
        animGroup.add(rack);

        const knuckle = makeMesh(`hinge_knuckle_${tag}`, makeRoundedBox(0.036 * S, 0.048 * S, 0.052 * S, 0.010 * S, 1, 2.4), matTrim);
        knuckle.position.set(sgn * (L.railX - 0.038 * S), L.hingeY, L.hingeZ);
        animGroup.add(knuckle);
    }

    // 3. Articulated Reclining Backrest (`backrest_pivot` + `makeOffsetGroup`)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'recline_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-38, 12] }, defaultOpenRatio: openAmount
    }));
    const reclineRad = -(0.30 + openAmount * 0.56);
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [reclineRad, 0, 0] });

    const stileX = L.seatW * 0.5 - 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(
            `back_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.backH, 0.042 * S, 0.011 * S, 2, smooth)),
            matFrame
        ));
        stile.position.set(sgn * stileX, L.backH * 0.5 - 0.01 * S, 0);
        backrestOff.add(stile);
    }

    const backTopRail = markNamedPart(makeMesh(
        'back_top_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.022 * S, 0.052 * S, 0.048 * S, 0.014 * S, 2, smooth)),
        matWood
    ));
    backTopRail.position.set(0, L.backH - 0.012 * S, 0);
    backrestOff.add(backTopRail);

    // Back louvers (intentional BACK 3/4 craftsmanship)
    for (let i = 0; i < 4; i++) {
        const sy = 0.13 * S + i * 0.145 * S;
        const slat = makeMesh(`back_slat_${i}`, makeRoundedBox(L.seatW - 0.04 * S, 0.072 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        slat.position.set(0, sy, -0.012 * S);
        backrestOff.add(slat);
    }

    // Rear aluminum prop brace bar mounted cleanly on backrest rear
    const braceBar = makeMesh('back_ratchet_brace', makeRoundedBox(L.seatW - 0.11 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5), matTrim);
    braceBar.position.set(0, 0.24 * S, -0.034 * S);
    backrestOff.add(braceBar);

    mountSurfaceDecal('decal_rear_badge', backTopRail, decalBadge, [0.16 * S, 0.040 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const backCushion = markNamedPart(makeMesh(
        'back_cushion',
        makeRoundedBox(L.backCushW, L.backCushH, L.backCushD, 0.032 * S, 3, 2.2),
        matFabric
    ));
    backCushion.position.set(0, L.backH * 0.48, 0.046 * S);
    backrestOff.add(backCushion);

    mountSurfaceDecal('decal_back_stripes', backCushion, decalStripe, [L.backCushW * 0.82, L.backCushH * 0.82], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Cylindrical bolster headrest pillow + fabric tie straps
    const bolsterLen = L.backCushW * 0.68;
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterLen * 0.5],
        [L.rBolster * 0.72, -bolsterLen * 0.46],
        [L.rBolster, -bolsterLen * 0.32],
        [L.rBolster * 1.04, 0],
        [L.rBolster, bolsterLen * 0.32],
        [L.rBolster * 0.72, bolsterLen * 0.46],
        [0, bolsterLen * 0.5]
    ], 14);
    const bolster = markNamedPart(makeMesh('headrest_bolster', bolsterGeo, matBolster));
    bolster.rotation.z = Math.PI * 0.5;
    bolster.position.set(0, L.backH - 0.12 * S, 0.095 * S);
    backrestOff.add(bolster);
    bolsterGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strapGeo = makeTaperedTube([
            [sgn * bolsterLen * 0.34, L.backH - 0.12 * S, 0.092 * S],
            [sgn * bolsterLen * 0.34, L.backH + 0.018 * S, 0.052 * S],
            [sgn * bolsterLen * 0.34, L.backH + 0.018 * S, -0.026 * S],
            [sgn * bolsterLen * 0.34, L.backH - 0.09 * S, -0.022 * S]
        ], 0.012 * S, 10, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] });
        const strap = makeMesh(`bolster_strap_${tag}`, strapGeo, matBolster);
        backrestOff.add(strap);
    }

    // 4. Optional Urban Sun Shade Canopy (`hasSunCanopy` structure knob)
    if (hasSunCanopy) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armPts = [
                [sgn * (stileX + 0.008 * S), L.backH - 0.14 * S, 0.0],
                [sgn * (stileX + 0.022 * S), L.backH + 0.14 * S, 0.04 * S],
                [sgn * (stileX + 0.016 * S), L.backH + 0.24 * S, 0.24 * S],
                [sgn * (stileX + 0.004 * S), L.backH + 0.21 * S, 0.44 * S]
            ];
            const armMesh = markNamedPart(makeMesh(
                `canopy_arm_${tag}`,
                makeTaperedTube(armPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.012 * S], 14, 8),
                matFrame
            ));
            const clampMesh = makeMesh(`canopy_clamp_${tag}`, makeRoundedBox(0.046 * S, 0.056 * S, 0.056 * S, 0.010 * S, 1, 2.4), matTrim);
            clampMesh.position.set(sgn * stileX, L.backH - 0.14 * S, 0);
            backrestOff.add(armMesh, clampMesh);
        }

        const canopyW = L.seatW + 0.06 * S;
        const canopyD = 0.44 * S;
        const visorGeo = makeCurvedPatch(canopyW, canopyD, 0.020 * S, 0.18, 0.08, { segX: 12, segY: 8 });
        const visor = markNamedPart(makeMesh('canopy_shade_visor', visorGeo, matFabric));
        visor.rotation.x = Math.PI * 0.5 + 0.12;
        visor.position.set(0, L.backH + 0.23 * S, 0.25 * S);
        backrestOff.add(visor);

        const canopyFrontBar = makeMesh('canopy_front_bar', makeRoundedBox(canopyW + 0.012 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.5), matFrame);
        canopyFrontBar.position.set(0, L.backH + 0.205 * S, 0.445 * S);
        const canopyLed = makeMesh('canopy_reading_led', makeRoundedBox(canopyW * 0.52, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
        canopyLed.position.set(0, L.backH + 0.191 * S, 0.445 * S);
        backrestOff.add(canopyFrontBar, canopyLed);
    }

    // 5. Under-Seat Pull-Out Beverage & Phone Tray (`drawer_tray_pivot`, prismatic_slide)
    const trayHousing = makeMesh(
        'tray_under_housing',
        makeRecessedPanel(L.trayW + 0.042 * S, L.trayH + 0.024 * S, L.trayD + 0.028 * S, 0.016 * S, L.trayD * 0.85, 0.005 * S, { upAxis: '+z' }),
        matFrame
    );
    trayHousing.position.set(0, L.trayY, L.trayFrontZ - L.trayD * 0.5 - 0.012 * S);
    animGroup.add(trayHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, L.trayFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'tray_slide_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);

    const trayFront = makeMesh(
        'tray_front_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.014 * S, L.trayH + 0.008 * S, 0.020 * S, 0.006 * S, 2, 2.4)),
        matWood
    );
    trayFront.position.set(0, 0, 0.008 * S);

    const trayPull = makeMesh(
        'tray_brass_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
        matTrim
    );
    trayPull.position.set(0, 0, 0.024 * S);

    const cupRingGeo = makeLatheProfile([
        [0, 0], [L.rCup, 0], [L.rCup, 0.022 * S], [L.rCup * 0.84, 0.022 * S],
        [L.rCup * 0.84, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const cupHolder = makeMesh('tray_cup_holder', cupRingGeo, matTrim);
    cupHolder.position.set(L.trayW * 0.24, -L.trayH * 0.22, -L.trayD * 0.36);
    cupRingGeo.dispose();

    const phonePad = makeMesh('tray_phone_pad', makeRoundedBox(L.trayW * 0.42, 0.008 * S, L.trayD * 0.56, 0.004 * S, 1, 2.5), matRubber);
    phonePad.position.set(-L.trayW * 0.18, -L.trayH * 0.20, -L.trayD * 0.46);

    drawerOff.add(trayBox, trayFront, trayPull, cupHolder, phonePad);

    // 6. Standard Hardware Interface Sockets & Analytical Collider
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('cup_slot', drawerOff, [L.trayW * 0.24, -L.trayH * 0.12, -L.trayD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [-L.trayW * 0.18, -L.trayH * 0.12, -L.trayD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.backH + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_urban_beach_chair', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}