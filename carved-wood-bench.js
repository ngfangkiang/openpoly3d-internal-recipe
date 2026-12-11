// Asset: carved_wood_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan carved wooden storage bench with hinged lift-up seat, recessed chest cavity, tufted cushion, and optional arched spindle backrest.

export const meta = {
    id: 'carved_wood_bench',
    name: 'Carved Wood Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_storage_lid', 'surface_placement'],
    sceneTags: ['bench', 'furniture', 'interior', 'carved', 'wood', 'artisan', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_heritage', options: ['walnut_heritage', 'honey_oak', 'ebony_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.44, min: 1.16, max: 1.72, step: 0.14 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Heritage Bench', values: { colorway: 'walnut_heritage', accentColor: '', widthSpan: 1.44, hasBackrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hallway Bench', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 1.16, hasBackrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Settle Open', values: { colorway: 'ebony_gilded', accentColor: '', widthSpan: 1.72, hasBackrest: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Hearthside Evening', values: { colorway: 'walnut_heritage', accentColor: '#FF9E2C', widthSpan: 1.58, hasBackrest: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Gallery Bench', values: { colorway: 'honey_oak', accentColor: '#D4A24C', widthSpan: 1.30, hasBackrest: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_wood_armchair', 'artisan_entryway_console', 'heirloom_wooden_coat_rack', 'carved_oak_coffee_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_heritage', 'honey_oak', 'ebony_gilded'], 'walnut_heritage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.16, 1.72, 1.44);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_heritage: { wood: '#7D4E2A', darkWood: '#523018', fabric: '#3B6352', pillow: '#B84A39', brass: '#D4A24C', glow: '#FF9E2C' },
        honey_oak: { wood: '#B8844A', darkWood: '#7E5428', fabric: '#355B8C', pillow: '#D69E3A', brass: '#C9A45C', glow: '#FFD27A' },
        ebony_gilded: { wood: '#3F342E', darkWood: '#261E1A', fabric: '#7C2938', pillow: '#C9973E', brass: '#E2B456', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_heritage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchD = 0.54 * S;
    const legH = 0.145 * S;
    const plinthH = 0.036 * S;
    const boxH = 0.215 * S;
    const boxW = benchW - 0.06 * S;
    const boxD = benchD - 0.08 * S;
    const seatBaseY = legH + plinthH + boxH;
    const lidThick = 0.038 * S;
    const cushionH = 0.044 * S;
    const lidW = hasBackrest ? (benchW - 0.11 * S) : (benchW + 0.016 * S);
    const lidD = hasBackrest ? (benchD - 0.085 * S) : (benchD - 0.02 * S);
    const lidHingeZ = hasBackrest ? (-boxD * 0.5 + 0.035 * S) : (-lidD * 0.5 + 0.012 * S);
    const backH = 0.94 * S;
    const backPostZ = -boxD * 0.5 - 0.015 * S;
    const armY = seatBaseY + 0.23 * S;
    const armX = benchW * 0.5 - 0.024 * S;

    const L = strictLayout({
        S, benchW, benchD, legH, plinthH, boxH, boxW, boxD,
        seatBaseY, lidThick, cushionH, lidW, lidD, lidHingeZ,
        backH, backPostZ, armY, armX,
        wallThick: 0.032 * S,
        recessDepth: boxH * 0.80,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkWood = makeMat('mat_bench_wood_dark', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matFabric = makeMat('mat_bench_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPillow = makeMat('mat_bench_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.84, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCarvingDecal = makeCanvasDecal('mat_bench_carving_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = '#3B2210';
        ctx.fillStyle = '#5E381B';
        ctx.lineWidth = Math.max(4, w * 0.018);

        // Outer carved botanical border
        const pad = w * 0.09;
        ctx.strokeRect(pad, h * 0.14, w - pad * 2, h * 0.72);
        ctx.lineWidth = Math.max(2, w * 0.009);
        ctx.strokeRect(pad + w * 0.03, h * 0.19, w - (pad + w * 0.03) * 2, h * 0.62);

        // Central carved lotus/rosette relief
        const rOuter = Math.min(w, h) * 0.24;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(rOuter * 0.52, 0, rOuter * 0.44, rOuter * 0.18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = '#C99A4E';
        ctx.fill();
        ctx.stroke();

        // Symmetrical acanthus scroll vines left & right
        ctx.strokeStyle = '#3B2210';
        ctx.lineWidth = Math.max(3, w * 0.015);
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * rOuter * 0.95, cy);
            ctx.bezierCurveTo(
                cx + sgn * w * 0.26, cy - h * 0.22,
                cx + sgn * w * 0.34, cy + h * 0.18,
                cx + sgn * w * 0.40, cy - h * 0.06
            );
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + sgn * w * 0.38, cy - h * 0.06, Math.min(w, h) * 0.055, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.74, metalness: 0.04, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_heritage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.darkWood);
        if (matByName.mat_bench_fabric) matByName.mat_bench_fabric.color.set(p.fabric);
        if (matByName.mat_bench_pillow) matByName.mat_bench_pillow.color.set(p.pillow);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_glow, g, 1.45);
        }
    });

    // 1. Turned Carved Baluster Legs, Brass Ferrules & Stretchers
    const legSegs = lodSeg(12, 8);
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.024 * S, 0.025 * S],
        [0.036 * S, 0.065 * S],
        [0.038 * S, 0.095 * S],
        [0.026 * S, 0.122 * S],
        [0.033 * S, 0.138 * S],
        [0.032 * S, L.legH + 0.022 * S],
        [0, L.legH + 0.022 * S]
    ], legSegs);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.021 * S, 0],
        [0.026 * S, 0.032 * S],
        [0.022 * S, 0.036 * S],
        [0, 0.036 * S]
    ], legSegs);

    const legX = L.boxW * 0.5 - 0.045 * S;
    const legZ = L.boxD * 0.5 - 0.045 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const ferrule = makeMesh(`bench_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `bench_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.legH * 0.52, -legZ],
            [sx * legX, L.legH * 0.52, legZ],
            0.015 * S, matDarkWood, { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'bench_rear_stretcher',
        [-legX, L.legH * 0.52, -legZ],
        [legX, L.legH * 0.52, -legZ],
        0.015 * S, matDarkWood, { parent: animGroup, embed: 0.018 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Stepped Lower Plinth & Scalloped Front Carved Skirt
    const lowerPlinth = markNamedPart(makeMesh(
        'bench_lower_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.042 * S, L.plinthH, L.boxD + 0.042 * S, 0.010 * S, 2, L.smooth)),
        matDarkWood
    ));
    lowerPlinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(lowerPlinth);

    const skirtHalfW = legX - 0.025 * S;
    const skirtPts = [
        [-skirtHalfW, 0.042 * S],
        [skirtHalfW, 0.042 * S],
        [skirtHalfW, 0.004 * S],
        [skirtHalfW * 0.72, 0.018 * S],
        [skirtHalfW * 0.36, 0.002 * S],
        [0, 0.022 * S],
        [-skirtHalfW * 0.36, 0.002 * S],
        [-skirtHalfW * 0.72, 0.018 * S],
        [-skirtHalfW, 0.004 * S]
    ];
    const skirtGeo = makeBeveledExtrude(skirtPts, 0.022 * S, 0.004 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 });
    const frontSkirt = markNamedPart(makeMesh('bench_front_skirt', skirtGeo, matWood));
    frontSkirt.position.set(0, L.legH - 0.032 * S, legZ + 0.012 * S);
    animGroup.add(frontSkirt);

    // Subtle under-plinth warm night-light cove strip (localized <= 10% emissive accent)
    const nightStrip = makeMesh(
        'bench_night_cove',
        makeRoundedBox(L.boxW * 0.42, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4),
        matGlow, false
    );
    nightStrip.position.set(0, L.legH - 0.004 * S, L.boxD * 0.5 + 0.002 * S);
    animGroup.add(nightStrip);

    // 3. Recessed Storage Chest Body (True Upward Cavity + Corner Pilasters)
    const chestY = L.legH + L.plinthH + L.boxH * 0.5;
    const chestBody = markNamedPart(makeMesh(
        'bench_chest_body',
        makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' }),
        matWood
    ));
    chestBody.position.set(0, chestY, 0);
    animGroup.add(chestBody);

    // 4 Fluted Corner Pilasters proud of chest box
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH + 0.006 * S, 0.044 * S, 0.009 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`bench_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matDarkWood);
            pil.position.set(sx * (L.boxW * 0.5 - 0.010 * S), chestY, sz * (L.boxD * 0.5 - 0.010 * S));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // 4. Front Carved Wainscot Panels, Woodcut Decals & Brass Lock Escutcheon
    const panelCount = widthSpan >= 1.56 ? 3 : 2;
    const innerSpanW = L.boxW - 0.14 * S;
    const panelGap = 0.045 * S;
    const frontPanelW = (innerSpanW - panelGap * (panelCount - 1)) / panelCount;
    const frontPanelH = L.boxH - 0.042 * S;
    const frontPanelD = 0.022 * S;
    const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, frontPanelD, 0.022 * S, 0.011 * S, 0.005 * S, { upAxis: '+z' });

    for (let i = 0; i < panelCount; i++) {
        const px = -innerSpanW * 0.5 + frontPanelW * 0.5 + i * (frontPanelW + panelGap);
        const fp = markNamedPart(makeMesh(`bench_front_panel_${i + 1}`, frontPanelGeo, matWood));
        fp.position.set(px, chestY, L.boxD * 0.5 + frontPanelD * 0.5 - 0.004 * S);
        animGroup.add(fp);

        mountSurfaceDecal(`bench_front_carving_${i + 1}`, fp, matCarvingDecal, [frontPanelW * 0.72, frontPanelH * 0.66], {
            face: '+z', insideRecess: true, recessDepth: 0.011 * S, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    frontPanelGeo.dispose();

    // Brass keyhole escutcheon & drop ring on upper front rail
    const lockPlate = markNamedPart(makeMesh(
        'bench_lock_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4)),
        matBrass
    ));
    lockPlate.position.set(0, L.seatBaseY - 0.026 * S, L.boxD * 0.5 + 0.014 * S);
    const lockRing = makeMesh('bench_lock_ring', new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12), matBrass);
    lockRing.position.set(0, L.seatBaseY - 0.038 * S, L.boxD * 0.5 + 0.022 * S);
    animGroup.add(lockPlate, lockRing);

    // Side Recessed Panels & Brass Carrying Handles
    const sidePanelW = L.boxD - 0.13 * S;
    const sidePanelH = L.boxH - 0.044 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sp = makeMesh(
            `bench_side_panel_${tag}`,
            makeRecessedPanel(0.020 * S, sidePanelH, sidePanelW, 0.020 * S, 0.010 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sp.position.set(sgn * (L.boxW * 0.5 + 0.006 * S), chestY, 0);
        const handleBase = makeMesh(`bench_side_handle_plate_${tag}`, makeRoundedBox(0.010 * S, 0.032 * S, 0.088 * S, 0.004 * S, 1, 2.4), matBrass);
        handleBase.position.set(sgn * (L.boxW * 0.5 + 0.016 * S), chestY + 0.015 * S, 0);
        const handleBar = makeMesh(`bench_side_handle_bar_${tag}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.5), matBrass);
        handleBar.position.set(sgn * (L.boxW * 0.5 + 0.028 * S), chestY + 0.004 * S, 0);
        animGroup.add(sp, handleBase, handleBar);
    }

    // Back 3/4 Carved Rear Wainscoting Panels (Never blank back)
    const backPanelW = (L.boxW - 0.18 * S) * 0.5;
    const backPanelGeo = makeRecessedPanel(backPanelW, frontPanelH, 0.020 * S, 0.020 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
    for (const sgn of [-1, 1]) {
        const bp = markNamedPart(makeMesh(`bench_back_panel_${sgn > 0 ? 'l' : 'r'}`, backPanelGeo, matWood));
        bp.position.set(sgn * (backPanelW * 0.5 + 0.025 * S), chestY, -L.boxD * 0.5 - 0.006 * S);
        animGroup.add(bp);
    }
    backPanelGeo.dispose();

    // 5. Hinged Lift-Up Carved Seat Lid & Tufted Cushion (lid_pivot -> lid_open_offset)
    const maxLidDeg = 72;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatBaseY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-maxLidDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [-openAmount * (maxLidDeg * Math.PI / 180), 0, 0]
    });

    const seatLid = markNamedPart(makeMesh(
        'bench_seat_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    seatLid.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
    lidOff.add(seatLid);

    // Inset underside lid rim to seat neatly into chest cavity
    const lidUnderRim = makeMesh(
        'bench_lid_under_rim',
        makeRoundedBox(L.boxW - L.wallThick * 2 - 0.018 * S, 0.016 * S, L.boxD - L.wallThick * 2 - 0.018 * S, 0.005 * S, 1, 2.5),
        matDarkWood
    );
    lidUnderRim.position.set(0, -0.006 * S, L.lidD * 0.5 - 0.012 * S);
    lidOff.add(lidUnderRim);

    // Rear Brass Strap Hinges
    for (const sgn of [-1, 1]) {
        const hx = sgn * (L.lidW * 0.34);
        const hingeKnuckle = makeMesh(`bench_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 8), matBrass);
        hingeKnuckle.rotation.z = Math.PI * 0.5;
        hingeKnuckle.position.set(hx, L.seatBaseY + 0.004 * S, L.lidHingeZ - 0.004 * S);
        const hingeStrap = makeMesh(`bench_hinge_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.008 * S, 0.082 * S, 0.003 * S, 1, 2.4), matBrass);
        hingeStrap.position.set(hx, L.lidThick + 0.002 * S, 0.042 * S);
        animGroup.add(hingeKnuckle);
        lidOff.add(hingeStrap);
    }

    // Plump Tufted Velvet Seat Cushion
    const cushW = L.lidW - 0.068 * S;
    const cushD = L.lidD - 0.064 * S;
    const cushion = markNamedPart(makeMesh(
        'bench_seat_cushion',
        makeRoundedBox(cushW, L.cushionH, cushD, 0.024 * S, 3, 2.15),
        matFabric
    ));
    cushion.position.set(0, L.lidThick + L.cushionH * 0.5 - 0.005 * S, L.lidD * 0.5 + 0.004 * S);
    lidOff.add(cushion);

    // Tufted Brass Buttons across cushion top
    const tuftCols = widthSpan >= 1.56 ? 4 : 3;
    const tuftGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < tuftCols; i++) {
        const tx = tuftCols === 1 ? 0 : (-cushW * 0.34 + (i / (tuftCols - 1)) * (cushW * 0.68));
        for (const tzSgn of [-1, 1]) {
            const tuft = makeMesh(`bench_tuft_${i + 1}_${tzSgn > 0 ? 'f' : 'b'}`, tuftGeo, matBrass);
            tuft.scale.set(1, 0.45, 1);
            tuft.position.set(tx, L.lidThick + L.cushionH - 0.005 * S, L.lidD * 0.5 + tzSgn * cushD * 0.22);
            lidOff.add(tuft);
        }
    }
    tuftGeo.dispose();

    // Asymmetric Cozy Throw Pillow (Hero Asymmetry accent)
    const pillow = markNamedPart(makeMesh(
        'bench_throw_pillow',
        makeRoundedBox(0.24 * S, 0.088 * S, 0.20 * S, 0.036 * S, 3, 2.1),
        matPillow
    ));
    pillow.position.set(-L.lidW * 0.31, L.lidThick + L.cushionH + 0.032 * S, L.lidD * 0.44);
    pillow.rotation.set(hasBackrest ? -0.26 : 0.04, 0.22 + (rand() - 0.5) * 0.06, -0.08);
    lidOff.add(pillow);

    // 6. Optional Carved Arched Backrest, Spindles, Lantern Finials & Scrolled Armrests
    let backGroup = null;
    if (hasBackrest) {
        backGroup = makeGroup('bench_backrest_group');
        animGroup.add(backGroup);

        const postX = L.armX;
        const postBaseY = L.legH + L.plinthH * 0.5;
        const postTotalH = L.backH - postBaseY;

        // Turned Back Stile Posts
        const backPostGeo = makeLatheProfile([
            [0, 0],
            [0.028 * S, 0],
            [0.030 * S, L.boxH + 0.04 * S],
            [0.025 * S, L.boxH + 0.16 * S],
            [0.031 * S, L.boxH + 0.24 * S],
            [0.024 * S, postTotalH - 0.08 * S],
            [0.030 * S, postTotalH - 0.02 * S],
            [0.024 * S, postTotalH],
            [0, postTotalH]
        ], legSegs);

        // Carved Finial Caps with Warm Glowing Lantern Core
        const finialBaseGeo = makeLatheProfile([
            [0, 0],
            [0.026 * S, 0],
            [0.034 * S, 0.018 * S],
            [0.022 * S, 0.032 * S],
            [0, 0.032 * S]
        ], legSegs);
        const finialCapGeo = makeLatheProfile([
            [0, 0],
            [0.030 * S, 0],
            [0.024 * S, 0.022 * S],
            [0.010 * S, 0.044 * S],
            [0, 0.052 * S]
        ], legSegs);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, backPostGeo, matDarkWood));
            post.position.set(sgn * postX, postBaseY, L.backPostZ);
            backGroup.add(post);

            const fBase = makeMesh(`bench_finial_base_${tag}`, finialBaseGeo, matBrass);
            fBase.position.set(sgn * postX, L.backH - 0.004 * S, L.backPostZ);
            const fGlow = makeMesh(`bench_finial_glow_${tag}`, new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.034 * S, 8), matGlow, false);
            fGlow.position.set(sgn * postX, L.backH + 0.040 * S, L.backPostZ);
            const fCap = makeMesh(`bench_finial_cap_${tag}`, finialCapGeo, matBrass);
            fCap.position.set(sgn * postX, L.backH + 0.054 * S, L.backPostZ);
            backGroup.add(fBase, fGlow, fCap);
        }
        backPostGeo.dispose();
        finialBaseGeo.dispose();
        finialCapGeo.dispose();

        // Lower Back Rail (above lid hinge clearance)
        const lowerRailY = L.seatBaseY + 0.095 * S;
        const lowerRail = markNamedPart(makeMesh(
            'bench_back_lower_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 - 0.02 * S, 0.044 * S, 0.034 * S, 0.008 * S, 2, L.smooth)),
            matWood
        ));
        lowerRail.position.set(0, lowerRailY, L.backPostZ);
        backGroup.add(lowerRail);

        // Sweeping Arched Carved Crest Rail
        const railSpan = postX - 0.012 * S;
        const crestPts = [
            [-railSpan, 0],
            [-railSpan * 0.65, 0.028 * S],
            [-railSpan * 0.25, 0.068 * S],
            [0, 0.088 * S],
            [railSpan * 0.25, 0.068 * S],
            [railSpan * 0.65, 0.028 * S],
            [railSpan, 0],
            [railSpan, -0.068 * S],
            [railSpan * 0.55, -0.048 * S],
            [0, -0.036 * S],
            [-railSpan * 0.55, -0.048 * S],
            [-railSpan, -0.068 * S]
        ];
        const crestGeo = makeBeveledExtrude(crestPts, 0.038 * S, 0.007 * S, { cornerRadius: 0.014 * S, bevelSegments: 2 });
        const crestRail = markNamedPart(makeMesh('bench_crest_rail', bakeConvexEdgeHighlight(crestGeo), matWood));
        const crestBaseY = L.backH - 0.065 * S;
        crestRail.position.set(0, crestBaseY, L.backPostZ);
        backGroup.add(crestRail);

        // Sculpted Center Backrest Medallion Splats (Front + Back carved decals)
        const splatH = (crestBaseY - 0.04 * S) - lowerRailY + 0.02 * S;
        const splatW = 0.26 * S;
        const centerSplat = markNamedPart(makeMesh(
            'bench_center_splat',
            makeRecessedPanel(splatW, splatH, 0.028 * S, 0.024 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' }),
            matDarkWood
        ));
        centerSplat.position.set(0, (lowerRailY + crestBaseY - 0.03 * S) * 0.5, L.backPostZ);
        backGroup.add(centerSplat);

        mountSurfaceDecal('bench_splat_carving_front', centerSplat, matCarvingDecal, [splatW * 0.78, splatH * 0.72], {
            face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('bench_splat_carving_back', centerSplat, matCarvingDecal, [splatW * 0.74, splatH * 0.68], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Turned Baluster Spindles flanking the center splat
        const spindlePerSide = widthSpan >= 1.56 ? 4 : 3;
        const spindleH = (crestBaseY - 0.035 * S) - lowerRailY + 0.035 * S;
        const spindleGeo = makeLatheProfile([
            [0, 0],
            [0.011 * S, 0],
            [0.015 * S, spindleH * 0.25],
            [0.018 * S, spindleH * 0.50],
            [0.014 * S, spindleH * 0.78],
            [0.011 * S, spindleH],
            [0, spindleH]
        ], lodSeg(10, 6));

        const startX = splatW * 0.5 + 0.065 * S;
        const endX = postX - 0.075 * S;
        for (const sgn of [-1, 1]) {
            for (let i = 0; i < spindlePerSide; i++) {
                const t = spindlePerSide === 1 ? 0.5 : i / (spindlePerSide - 1);
                const sxPos = sgn * (startX + t * (endX - startX));
                const sp = makeMesh(`bench_spindle_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, spindleGeo, matWood);
                sp.position.set(sxPos, lowerRailY, L.backPostZ);
                backGroup.add(sp);
            }
        }
        spindleGeo.dispose();

        // Sculpted Scrolled Armrests & Turned Front Arm Supports (outside lid width for zero open-lid clip)
        const armFrontZ = L.boxD * 0.5 - 0.038 * S;
        const armSupportH = L.armY - (L.seatBaseY - 0.02 * S);
        const armPostGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.027 * S, armSupportH * 0.35],
            [0.020 * S, armSupportH * 0.68],
            [0.025 * S, armSupportH],
            [0, armSupportH]
        ], legSegs);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armPost = markNamedPart(makeMesh(`bench_arm_post_${tag}`, armPostGeo, matDarkWood));
            armPost.position.set(sgn * postX, L.seatBaseY - 0.02 * S, armFrontZ);
            backGroup.add(armPost);

            const armCurve = [
                [sgn * postX, L.armY + 0.032 * S, L.backPostZ + 0.010 * S],
                [sgn * postX, L.armY + 0.008 * S, L.backPostZ + (armFrontZ - L.backPostZ) * 0.35],
                [sgn * postX, L.armY - 0.006 * S, L.backPostZ + (armFrontZ - L.backPostZ) * 0.72],
                [sgn * postX, L.armY + 0.014 * S, armFrontZ + 0.024 * S],
                [sgn * postX, L.armY - 0.018 * S, armFrontZ + 0.044 * S]
            ];
            const armRail = markNamedPart(makeMesh(
                `bench_armrest_${tag}`,
                bakeConvexEdgeHighlight(makeTaperedTube(armCurve, [0.024 * S, 0.026 * S, 0.027 * S, 0.029 * S, 0.020 * S], 14, 8, {
                    profile: 'rect', aspect: 0.68, normalHint: [0, 1, 0], capEnds: true
                })),
                matWood
            ));
            backGroup.add(armRail);
        }
        armPostGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    const seatTopLocalY = L.lidThick + L.cushionH - 0.004 * S;
    addSocket('seat_point', lidOff, [0, seatTopLocalY, L.lidD * 0.5], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('top_stack', lidOff, [L.lidW * 0.28, seatTopLocalY, L.lidD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, L.legH + L.plinthH + 0.045 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addAutoCollider([lowerPlinth, chestBody], { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_bench_lid', type: 'box', parentNode: lidOff, layer: 'prop' });
    if (backGroup) {
        addAutoCollider(backGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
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