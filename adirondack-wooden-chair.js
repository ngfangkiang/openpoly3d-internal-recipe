// Asset: adirondack_wooden_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'adirondack_wooden_chair',
    name: 'Adirondack Wooden Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'armrest_surface', 'outdoor_patio'],
    sceneTags: ['chair', 'adirondack', 'furniture', 'wood', 'lounge', 'patio', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_natural', options: ['cedar_natural', 'coastal_navy', 'weathered_sage', 'cherry_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.66, step: 0.03 },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        hasSideLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Porch Classic', values: { colorway: 'cedar_natural', accentColor: '', seatWidth: 0.56, hasCushion: true, hasSideLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Timber', values: { colorway: 'weathered_sage', accentColor: '', seatWidth: 0.48, hasCushion: false, hasSideLantern: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut Lounger', values: { colorway: 'cherry_walnut', accentColor: '', seatWidth: 0.66, hasCushion: true, hasSideLantern: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Lantern Dusk Porch', values: { colorway: 'cedar_natural', accentColor: '#FF9E2C', seatWidth: 0.58, hasCushion: true, hasSideLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coastal Navy Slats', values: { colorway: 'coastal_navy', accentColor: '#00E5FF', seatWidth: 0.60, hasCushion: false, hasSideLantern: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cedar_adirondack_ottoman', 'slatted_patio_side_table', 'woven_porch_lantern_stand', 'wooden_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_natural', 'coastal_navy', 'weathered_sage', 'cherry_walnut'], 'cedar_natural');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.66, 0.56);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasCushion, hasSideLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_natural: { wood: '#A46A3C', woodDark: '#724624', cushion: '#3B6E5C', cushionTrim: '#F0E4CE', brass: '#D4A24C', glow: '#FF9E2C' },
        coastal_navy: { wood: '#34547A', woodDark: '#233B57', cushion: '#EFE7D6', cushionTrim: '#C93B4B', brass: '#C8D2DC', glow: '#FFE29A' },
        weathered_sage: { wood: '#6F856D', woodDark: '#4D5E4C', cushion: '#D8C7A8', cushionTrim: '#5A4634', brass: '#C69D52', glow: '#FFB84D' },
        cherry_walnut: { wood: '#6E3B26', woodDark: '#4A2618', cushion: '#C94B3B', cushionTrim: '#F4E5CE', brass: '#DDA84F', glow: '#FF9A3C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_natural;
    const glowHex = resolveHex(accentColor, pal.glow);

    const innerW = seatWidth * S;
    const plankT = 0.025 * S;
    const legThick = 0.032 * S;
    const sideX = innerW * 0.5 + plankT * 0.5;
    const frontLegX = sideX + plankT * 0.5 + legThick * 0.5 - 0.005 * S;
    const armY = 0.59 * S;

    const L = strictLayout({
        S, innerW, plankT, legThick, sideX, frontLegX, armY,
        frontZ: 0.33 * S, rearZ: -0.45 * S,
        legW: 0.072 * S, armTopY: armY + plankT * 0.5,
        seatFrontY: 0.415 * S, seatRearY: 0.265 * S,
        seatPointY: (hasCushion ? 0.425 : 0.395) * S,
        backBaseY: 0.275 * S, backBaseZ: -0.155 * S, backPitch: -0.34,
        rBolt: 0.011 * S, rCoaster: 0.056 * S, rCandle: 0.018 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCushionTrim = makeMat('mat_chair_cushion_trim', 'secondary_trim', {
        color: pal.cushionTrim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_natural;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_cushion_trim) matByName.mat_chair_cushion_trim.color.set(p.cushionTrim);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.65);
        }
    });

    const stringerPts = [
        [0.365 * S, 0.405 * S], [0.16 * S, 0.355 * S], [-0.155 * S, 0.265 * S],
        [-0.415 * S, 0.105 * S], [-0.455 * S, 0.0], [-0.335 * S, 0.0],
        [-0.14 * S, 0.148 * S], [0.12 * S, 0.228 * S], [0.345 * S, 0.295 * S]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.plankT, 0.0045 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const frontLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick, L.armY + 0.006 * S, L.legW, 0.007 * S, 2, L.smooth));
    const gussetPts = [[0.0, 0.0], [0.068 * S, 0.0], [0.068 * S, 0.115 * S], [0.014 * S, 0.115 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S }));
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.004 * S], [L.rBolt * 0.72, 0.011 * S], [0, 0.013 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`chair_side_stringer_${tag}`, stringerGeo, matWoodDark));
        stringer.position.set(sgn * L.sideX, 0, 0);
        animGroup.add(stringer);

        const frontLeg = markNamedPart(makeMesh(`chair_front_leg_${tag}`, frontLegGeo, matWoodDark));
        frontLeg.position.set(sgn * L.frontLegX, (L.armY + 0.006 * S) * 0.5, L.frontZ);
        animGroup.add(frontLeg);

        const footCap = makeMesh(`chair_front_foot_${tag}`, makeRoundedBox(L.legThick + 0.006 * S, 0.022 * S, L.legW + 0.006 * S, 0.005 * S, 1, 2.4), matBrass);
        footCap.position.set(sgn * L.frontLegX, 0.011 * S, L.frontZ);
        animGroup.add(footCap);

        const gusset = makeMesh(`chair_arm_gusset_${tag}`, gussetGeo, matWoodDark);
        gusset.position.set(sgn * (L.frontLegX + L.legThick * 0.35), L.armY - 0.112 * S, L.frontZ - 0.032 * S);
        animGroup.add(gusset);

        const armPts = [
            [sgn * -0.048 * S, -0.34 * S],
            [sgn * 0.042 * S, -0.34 * S],
            [sgn * 0.068 * S, 0.02 * S],
            [sgn * 0.095 * S, 0.31 * S],
            [sgn * 0.082 * S, 0.43 * S],
            [sgn * 0.012 * S, 0.455 * S],
            [sgn * -0.056 * S, 0.425 * S],
            [sgn * -0.064 * S, 0.24 * S]
        ];
        if (sgn < 0) armPts.reverse();
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.plankT, 0.006 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
        const armMesh = markNamedPart(makeMesh(`chair_armrest_${tag}`, armGeo, matWood));
        armMesh.rotation.x = Math.PI * 0.5;
        armMesh.position.set(sgn * (L.frontLegX + 0.018 * S), L.armY, 0);
        animGroup.add(armMesh);
        armGeo.dispose();

        makeStrutBetween(
            `chair_rear_arm_post_${tag}`,
            [sgn * (L.sideX + 0.004 * S), 0.18 * S, -0.275 * S],
            [sgn * (L.frontLegX + 0.002 * S), L.armY - 0.006 * S, -0.285 * S],
            [0.018 * S, 0.016 * S], matWoodDark, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );

        for (const [bi, by] of [[0, 0.37 * S], [1, 0.315 * S]]) {
            const bolt = makeMesh(`chair_leg_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sgn * (L.frontLegX + L.legThick * 0.5 - 0.002 * S), by, L.frontZ + (bi === 0 ? 0.012 : -0.012) * S);
            animGroup.add(bolt);
        }
    }
    stringerGeo.dispose(); frontLegGeo.dispose(); gussetGeo.dispose();

    const frontApron = markNamedPart(makeMesh('chair_front_apron', makeRoundedBox(L.innerW + L.plankT * 1.4, 0.068 * S, L.plankT, 0.006 * S, 2, L.smooth), matWoodDark));
    frontApron.position.set(0, 0.348 * S, L.frontZ - 0.004 * S);
    const frontStretcher = makeMesh('chair_front_stretcher', makeRoundedBox(L.frontLegX * 2.0 - 0.012 * S, 0.044 * S, 0.026 * S, 0.006 * S, 2, L.smooth), matWoodDark);
    frontStretcher.position.set(0, 0.145 * S, L.frontZ);
    const rearStretcherLow = makeMesh('chair_rear_stretcher_low', makeRoundedBox(L.innerW + L.plankT * 1.2, 0.046 * S, 0.028 * S, 0.006 * S, 2, L.smooth), matWoodDark);
    rearStretcherLow.position.set(0, 0.115 * S, -0.345 * S);
    const rearArmTieRail = markNamedPart(makeMesh('chair_rear_arm_tie_rail', makeRoundedBox(L.frontLegX * 2.0 + 0.06 * S, 0.048 * S, 0.032 * S, 0.007 * S, 2, L.smooth), matWoodDark));
    rearArmTieRail.position.set(0, L.armY - 0.028 * S, -0.30 * S);
    animGroup.add(frontApron, frontStretcher, rearStretcherLow, rearArmTieRail);

    const seatSlatCount = 6;
    const seatW = L.innerW + L.plankT * 1.15;
    for (let i = 0; i < seatSlatCount; i++) {
        const u = i / (seatSlatCount - 1);
        const sz = (0.345 - u * 0.47) * S;
        const sy = (0.418 - u * 0.132 + Math.sin(u * Math.PI) * 0.008) * S;
        const slatD = (i === 0 ? 0.072 : 0.066) * S;
        const slat = makeMesh(`chair_seat_slat_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(seatW, 0.022 * S, slatD, 0.006 * S, 2, L.smooth)), matWood);
        slat.position.set(0, sy, sz);
        slat.rotation.set(i === 0 ? 0.44 : 0.275, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.014);
        animGroup.add(slat);
    }

    const backGroup = makeGroup('chair_backrest_assembly');
    backGroup.position.set(0, L.backBaseY, L.backBaseZ);
    backGroup.rotation.x = L.backPitch;
    animGroup.add(backGroup);

    const backRailLow = markNamedPart(makeMesh('chair_back_rail_low', makeRoundedBox(L.innerW + L.plankT * 1.2, 0.056 * S, 0.030 * S, 0.007 * S, 2, L.smooth), matWoodDark));
    backRailLow.position.set(0, 0.065 * S, -0.020 * S);
    const backRailUp = markNamedPart(makeMesh('chair_back_rail_upper', makeRoundedBox(L.innerW + 0.14 * S, 0.062 * S, 0.032 * S, 0.008 * S, 2, L.smooth), matWoodDark));
    backRailUp.position.set(0, 0.435 * S, -0.022 * S);
    backGroup.add(backRailLow, backRailUp);

    const fanHalf = 3;
    for (let i = -fanHalf; i <= fanHalf; i++) {
        const frac = Math.abs(i) / fanHalf;
        const slatH = (0.715 - 0.155 * frac * frac) * S;
        const slatW = (0.064 - 0.006 * frac) * S;
        const baseX = i * (L.innerW * 0.132);
        const fanAngle = -i * 0.058;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, 0.021 * S, 0.006 * S, 2, L.smooth, 1.18));
        const slat = makeMesh(`chair_back_slat_${i + fanHalf}`, slatGeo, matWood);
        const midY = slatH * 0.5;
        slat.position.set(baseX - Math.sin(fanAngle) * midY, Math.cos(fanAngle) * midY, 0.002 * S + frac * 0.006 * S);
        slat.rotation.set(0, -i * 0.032, fanAngle);
        backGroup.add(slat);
        slatGeo.dispose();

        if (i === -fanHalf || i === 0 || i === fanHalf) {
            const bBolt = makeMesh(`chair_back_bolt_${i + fanHalf}`, boltGeo, matBrass);
            bBolt.rotation.x = Math.PI * 0.5;
            bBolt.position.set(baseX - Math.sin(fanAngle) * 0.435 * S, 0.435 * S, 0.012 * S + frac * 0.006 * S);
            backGroup.add(bBolt);
        }
    }
    boltGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh('chair_rear_plaque_frame', makeRoundedBox(0.145 * S, 0.038 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass));
    mountOnBounds(plaqueFrame, backRailUp, '-z', 0.002 * S, [0, 0, 0], backGroup);
    const matPlaqueDecal = makeCanvasDecal('mat_chair_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F7DF9E';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIMBERCRAFT 1903', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.42, transparent: false });
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.128 * S, 0.028 * S], { face: '-z', surfaceOffset: 0.0035, parent: backGroup });

    const leftArmMesh = animGroup.getObjectByName('chair_armrest_l');
    if (leftArmMesh) {
        const matCoasterDecal = makeCanvasDecal('mat_chair_coaster', (ctx, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx.fillStyle = '#6A4426';
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#D9B47A';
            ctx.lineWidth = 8;
            ctx.beginPath(); ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#B8894F';
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2); ctx.stroke();
        }, { width: 256, height: 256, roughness: 0.76, metalness: 0.04, clipCircle: true });
        const coasterPad = makeMesh('chair_arm_coaster', makeLatheProfile([[0, 0], [L.rCoaster, 0], [L.rCoaster, 0.007 * S], [L.rCoaster * 0.92, 0.009 * S], [0, 0.009 * S]], 16), matWoodDark);
        coasterPad.position.set(L.frontLegX + 0.028 * S, L.armTopY - 0.002 * S, 0.315 * S);
        animGroup.add(coasterPad);
        mountSurfaceDecal('chair_arm_coaster_decal', coasterPad, matCoasterDecal, [L.rCoaster * 1.78, L.rCoaster * 1.78], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: animGroup
        });
    }

    if (hasCushion) {
        const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.innerW - 0.024 * S, 0.068 * S, 0.44 * S, 0.028 * S, 2, 2.2), matCushion));
        seatCushion.position.set(0, 0.376 * S, 0.082 * S);
        seatCushion.rotation.x = 0.275;
        animGroup.add(seatCushion);

        const cushionPiping = makeMesh('chair_seat_piping', makeRoundedBox(L.innerW - 0.018 * S, 0.014 * S, 0.445 * S, 0.006 * S, 2, 2.4), matCushionTrim);
        cushionPiping.position.set(0, 0.376 * S, 0.082 * S);
        cushionPiping.rotation.x = 0.275;
        animGroup.add(cushionPiping);

        const pillow = markNamedPart(makeMesh('chair_headrest_pillow', makeRoundedBox(L.innerW * 0.62, 0.165 * S, 0.082 * S, 0.036 * S, 2, 2.15), matCushion));
        pillow.position.set(0, 0.50 * S, 0.048 * S);
        backGroup.add(pillow);

        for (const sx of [-1, 1]) {
            const strapPts = [
                [sx * L.innerW * 0.24, 0.50 * S, 0.042 * S],
                [sx * L.innerW * 0.27, 0.51 * S, -0.025 * S],
                [sx * L.innerW * 0.18, 0.45 * S, -0.042 * S]
            ];
            const strap = makeMesh(`chair_pillow_strap_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(strapPts, 0.009 * S, 10, 6, { profile: 'strap', aspect: 2.2 }), matCushionTrim);
            backGroup.add(strap);

            const tuft = makeMesh(`chair_pillow_tuft_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matCushionTrim);
            tuft.scale.set(1, 1, 0.55);
            tuft.position.set(sx * L.innerW * 0.14, 0.50 * S, 0.085 * S);
            backGroup.add(tuft);
        }
    }

    if (hasSideLantern) {
        const lanX = -(L.frontLegX + 0.026 * S);
        const lanY = L.armTopY - 0.002 * S;
        const lanZ = 0.305 * S;
        const lanGroup = makeGroup('chair_side_lantern_group');
        lanGroup.position.set(lanX, lanY, lanZ);
        lanGroup.rotation.y = 0.22;
        animGroup.add(lanGroup);

        const lanBase = markNamedPart(makeMesh('chair_lantern_base', makeRoundedBox(0.092 * S, 0.024 * S, 0.092 * S, 0.008 * S, 2, 2.4), matBrass));
        lanBase.position.set(0, 0.012 * S, 0);
        const lanGlass = makeMesh('chair_lantern_glass', makeLatheProfile([[0.032 * S, 0.020 * S], [0.036 * S, 0.075 * S], [0.033 * S, 0.130 * S]], 12), matGlass, false);
        const lanCandle = makeMesh('chair_lantern_candle', makeLatheProfile([[0, 0.020 * S], [L.rCandle, 0.020 * S], [L.rCandle * 0.92, 0.076 * S], [0, 0.078 * S]], 10), matCushionTrim);
        const lanFlame = markNamedPart(makeMesh('chair_lantern_flame', makeLatheProfile([[0, 0.075 * S], [0.012 * S, 0.090 * S], [0.007 * S, 0.112 * S], [0, 0.122 * S]], 10), matGlow, false));
        const lanCap = makeMesh('chair_lantern_cap', makeLatheProfile([[0, 0.126 * S], [0.052 * S, 0.126 * S], [0.044 * S, 0.150 * S], [0.016 * S, 0.172 * S], [0, 0.176 * S]], 12), matBrass);
        const lanRing = makeMesh('chair_lantern_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matBrass);
        lanRing.position.set(0, 0.190 * S, 0);
        lanGroup.add(lanBase, lanGlass, lanCandle, lanFlame, lanCap, lanRing);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`chair_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * 0.038 * S, 0.020 * S, sz * 0.038 * S],
                    [sx * 0.040 * S, 0.132 * S, sz * 0.040 * S],
                    0.0045 * S, matBrass, { parent: lanGroup, embed: 0.008 * S, radialSeg: 6 }
                );
            }
        }
    }

    addSocket('seat_point', animGroup, [0, L.seatPointY, 0.05 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.frontLegX + 0.028 * S, L.armTopY + 0.009 * S, 0.315 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_adirondack_chair', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}