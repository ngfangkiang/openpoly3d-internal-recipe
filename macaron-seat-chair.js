// Asset: macaron_seat_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Parisian double-shell macaron café chair with ruffled pieds, turned splayed legs, and optional backrest/armrests.

export const meta = {
    id: 'macaron_seat_chair',
    name: 'Macaron Seat Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.44, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'swivel_seat', 'surface_placement'],
    sceneTags: ['chair', 'macaron', 'seat', 'cafe', 'interior', 'furniture', 'pastel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'matcha_pistachio', 'lavender_berry', 'lemon_butter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.46, max: 0.64, step: 0.04 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Macaron Chair', values: { colorway: 'strawberry_cream', accentColor: '', seatWidth: 0.54, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Matcha Bistro Chair', values: { colorway: 'matcha_pistachio', accentColor: '', seatWidth: 0.46, hasBackrest: true, hasArmrests: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Lavender Lounge', values: { colorway: 'lavender_berry', accentColor: '', seatWidth: 0.64, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Café Glow', values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', seatWidth: 0.54, hasBackrest: true, hasArmrests: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lemon Macaron Stool', values: { colorway: 'lemon_butter', accentColor: '#FF3B6B', seatWidth: 0.50, hasBackrest: false, hasArmrests: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'pastel_cafe_table', 'patisserie_display_counter', 'velvet_pastry_ottoman'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'matcha_pistachio', 'lavender_berry', 'lemon_butter'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.46, 0.64, 0.54);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasBackrest, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: { shell: '#F29CB0', pied: '#E2829A', cream: '#FFF6E5', wood: '#C89B6E', brass: '#D4A24C', glide: '#3A414A', glow: '#FF9E2C' },
        matcha_pistachio: { shell: '#8FB988', pied: '#74A16D', cream: '#F9F3DF', wood: '#9C6B3F', brass: '#D4A24C', glide: '#3A414A', glow: '#FFE082' },
        lavender_berry: { shell: '#B59AD6', pied: '#9A7EC0', cream: '#FFF5F8', wood: '#7A5438', brass: '#D8B46C', glide: '#363C46', glow: '#E09BFF' },
        lemon_butter: { shell: '#F4D576', pied: '#E0BD58', cream: '#FFFBF0', wood: '#B98758', brass: '#C99846', glide: '#3A414A', glow: '#FF708D' }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSeat = seatWidth * 0.5 * S;
    const L = strictLayout({
        S,
        rSeat,
        seatY: 0.45 * S,
        swivelY: 0.305 * S,
        apronY: 0.292 * S,
        apronH: 0.036 * S,
        rApron: rSeat * 0.76,
        rLegTop: rSeat * 0.64,
        rLegFoot: rSeat * 0.90,
        stretcherY: 0.135 * S,
        rStretcher: rSeat * 0.78,
        lowerShellBotY: 0.305 * S,
        lowerShellTopY: 0.356 * S,
        creamBotY: 0.352 * S,
        creamTopY: 0.398 * S,
        upperShellBotY: 0.394 * S,
        upperShellTopY: 0.450 * S,
        backCenterY: 0.675 * S,
        backCenterZ: -rSeat * 0.86,
        backW: seatWidth * 0.90 * S,
        backH: 0.255 * S,
        armY: 0.615 * S,
        armX: rSeat * 1.04
    });

    const matShell = makeMat('mat_macaron_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matPied = makeMat('mat_macaron_pied', 'secondary_trim', {
        color: pal.pied, roughness: 0.87, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCream = makeMat('mat_macaron_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.79, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlide = makeMat('mat_chair_glide', 'secondary_trim', {
        color: pal.glide, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_macaron_badge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2C22';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6C275';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7DF9E';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MACARON', cx, cy - h * 0.08, w * 0.64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `${Math.round(w * 0.095)}px sans-serif`;
        ctx.fillText('ATELIER', cx, cy + h * 0.12, w * 0.54);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_macaron_shell) matByName.mat_macaron_shell.color.set(p.shell);
        if (matByName.mat_macaron_pied) matByName.mat_macaron_pied.color.set(p.pied);
        if (matByName.mat_macaron_cream) matByName.mat_macaron_cream.color.set(p.cream);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. Under-Seat Structural Chassis & Splayed Turned Legs ----
    const radialHi = lodSeg(24, 16);
    const radialMed = lodSeg(14, 10);
    const radialLo = lodSeg(10, 8);

    const apronGeo = makeLatheProfile([
        [0, L.apronY - L.apronH * 0.5],
        [L.rApron * 0.92, L.apronY - L.apronH * 0.5],
        [L.rApron, L.apronY - L.apronH * 0.25],
        [L.rApron, L.apronY + L.apronH * 0.35],
        [L.rApron * 0.94, L.apronY + L.apronH * 0.5],
        [0, L.apronY + L.apronH * 0.5]
    ], radialHi);
    const apronMesh = markNamedPart(makeMesh('chair_under_apron', apronGeo, matWood));
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, L.apronY - L.apronH * 0.85],
        [0.068 * S, L.apronY - L.apronH * 0.85],
        [0.082 * S, L.apronY - L.apronH * 0.45],
        [0.072 * S, L.swivelY + 0.012 * S],
        [0, L.swivelY + 0.012 * S]
    ], radialMed);
    const hubMesh = markNamedPart(makeMesh('chair_swivel_hub', hubGeo, matBrass));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const glowRingPts = [];
    const ringSegs = lodSeg(20, 14);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        glowRingPts.push([Math.cos(a) * L.rApron * 0.82, L.apronY - L.apronH * 0.48, Math.sin(a) * L.rApron * 0.82]);
    }
    const glowRingGeo = makeTaperedTube(glowRingPts, 0.0055 * S, ringSegs, 6, { closed: true });
    const glowRingMesh = makeMesh('chair_under_glow_ring', glowRingGeo, matGlow, false);
    animGroup.add(glowRingMesh);
    glowRingGeo.dispose();

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legTags = ['fl', 'bl', 'br', 'fr'];
    const legLen = Math.hypot(L.rLegFoot - L.rLegTop, L.apronY + 0.008 * S);

    const legWoodGeo = makeLatheProfile([
        [0, 0.048 * S],
        [0.0145 * S, 0.048 * S],
        [0.019 * S, legLen * 0.35],
        [0.024 * S, legLen * 0.78],
        [0.026 * S, legLen],
        [0, legLen]
    ], radialLo);
    const ferruleGeo = makeLatheProfile([
        [0, 0.006 * S],
        [0.0125 * S, 0.006 * S],
        [0.0155 * S, 0.056 * S],
        [0, 0.056 * S]
    ], radialLo);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [0.014 * S, 0],
        [0.014 * S, 0.009 * S],
        [0, 0.009 * S]
    ], radialLo);

    const stretcherPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        const t = L.stretcherY / (L.apronY + 0.008 * S);
        const rAtY = L.rLegFoot * (1 - t) + L.rLegTop * t;
        stretcherPts.push([Math.cos(a) * rAtY, L.stretcherY, Math.sin(a) * rAtY]);
    }
    const stretcherGeo = makeTaperedTube(stretcherPts, 0.0085 * S, ringSegs, 8, { closed: true });
    const stretcherMesh = markNamedPart(makeMesh('chair_stretcher_ring', stretcherGeo, matBrass));
    animGroup.add(stretcherMesh);
    stretcherGeo.dispose();

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();

    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const tag = legTags[i];
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const fx = cosA * L.rLegFoot, fz = sinA * L.rLegFoot;
        const tx = cosA * L.rLegTop, tz = sinA * L.rLegTop;
        const ty = L.apronY + 0.008 * S;

        dirVec.set(tx - fx, ty, tz - fz).normalize();
        quat.setFromUnitVectors(upVec, dirVec);

        const legMesh = markNamedPart(makeMesh(`chair_leg_${tag}`, legWoodGeo, matWood));
        legMesh.position.set(fx, 0, fz);
        legMesh.quaternion.copy(quat);

        const ferMesh = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
        ferMesh.position.set(fx, 0, fz);
        ferMesh.quaternion.copy(quat);

        const glideMesh = makeMesh(`chair_glide_${tag}`, glideGeo, matGlide);
        glideMesh.position.set(fx, 0, fz);

        const tStr = L.stretcherY / ty;
        const sx = fx + (tx - fx) * tStr;
        const sz = fz + (tz - fz) * tStr;
        const collarMesh = makeMesh(`chair_stretcher_collar_${tag}`, makeRoundedBox(0.038 * S, 0.024 * S, 0.038 * S, 0.008 * S, 1, 2.4), matBrass);
        collarMesh.position.set(sx, L.stretcherY, sz);
        collarMesh.rotation.y = -ang;

        const gussetMesh = makeMesh(`chair_leg_gusset_${tag}`, makeRoundedBox(0.068 * S, 0.022 * S, 0.056 * S, 0.007 * S, 1, 2.5), matBrass);
        gussetMesh.position.set(tx, L.apronY - L.apronH * 0.42, tz);
        gussetMesh.rotation.y = -ang;

        animGroup.add(legMesh, ferMesh, glideMesh, collarMesh, gussetMesh);
    }
    legWoodGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    // ---- 2. Swivel Pivot & Double-Shell Macaron Cushion Seat ----
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const relY = (worldY) => worldY - L.swivelY;

    // Lower Macaron Shell (plump inverted dome)
    const lowerShellGeo = makeLatheProfile([
        [0, relY(L.lowerShellBotY)],
        [L.rSeat * 0.72, relY(L.lowerShellBotY)],
        [L.rSeat * 0.90, relY(L.lowerShellBotY + 0.010 * S)],
        [L.rSeat * 0.99, relY(L.lowerShellBotY + 0.028 * S)],
        [L.rSeat * 0.97, relY(L.lowerShellTopY)],
        [0, relY(L.lowerShellTopY)]
    ], radialHi);
    const lowerShellMesh = markNamedPart(makeMesh('macaron_shell_lower', lowerShellGeo, matShell));
    seatSwivelPivot.add(lowerShellMesh);
    lowerShellGeo.dispose();

    // Scalloped Ruffled Macaron "Pied" 2D Contour (24 lobes)
    const piedPts = [];
    const piedLobes = 24;
    const piedSteps = piedLobes * 2;
    for (let i = 0; i < piedSteps; i++) {
        const a = (i / piedSteps) * Math.PI * 2;
        const rWave = L.rSeat * (0.985 + (i % 2 === 0 ? 0.024 : -0.012));
        piedPts.push([Math.cos(a) * rWave, Math.sin(a) * rWave]);
    }
    const piedGeo = makeBeveledExtrude(piedPts, 0.014 * S, 0.005 * S, { axis: 'y', bevelSegments: 1, smoothBevel: true });
    const lowerPiedMesh = markNamedPart(makeMesh('macaron_pied_lower', piedGeo, matPied));
    lowerPiedMesh.position.set(0, relY(L.lowerShellTopY - 0.004 * S), 0);
    const upperPiedMesh = markNamedPart(makeMesh('macaron_pied_upper', piedGeo, matPied));
    upperPiedMesh.position.set(0, relY(L.upperShellBotY - 0.002 * S), 0);
    upperPiedMesh.rotation.y = Math.PI / piedLobes;
    seatSwivelPivot.add(lowerPiedMesh, upperPiedMesh);
    piedGeo.dispose();

    // Creamy Ganache Filling Layer
    const creamGeo = makeLatheProfile([
        [0, relY(L.creamBotY)],
        [L.rSeat * 0.91, relY(L.creamBotY)],
        [L.rSeat * 0.965, relY((L.creamBotY + L.creamTopY) * 0.5)],
        [L.rSeat * 0.91, relY(L.creamTopY)],
        [0, relY(L.creamTopY)]
    ], radialHi);
    const creamMesh = markNamedPart(makeMesh('macaron_cream_filling', creamGeo, matCream));
    seatSwivelPivot.add(creamMesh);
    creamGeo.dispose();

    // Upper Macaron Shell Cushion (ergonomic plump crown at seatY = 0.45 * S)
    const upperShellGeo = makeLatheProfile([
        [0, relY(L.upperShellBotY)],
        [L.rSeat * 0.97, relY(L.upperShellBotY)],
        [L.rSeat * 1.00, relY(L.upperShellBotY + 0.022 * S)],
        [L.rSeat * 0.91, relY(L.upperShellTopY - 0.010 * S)],
        [L.rSeat * 0.62, relY(L.upperShellTopY - 0.002 * S)],
        [0, relY(L.upperShellTopY)]
    ], radialHi);
    const upperShellMesh = markNamedPart(makeMesh('macaron_shell_upper', upperShellGeo, matShell));
    seatSwivelPivot.add(upperShellMesh);
    upperShellGeo.dispose();

    // Delicate Brass Accent Piping Ring along cream equator
    const pipingPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        pipingPts.push([Math.cos(a) * L.rSeat * 0.958, relY((L.creamBotY + L.creamTopY) * 0.5), Math.sin(a) * L.rSeat * 0.958]);
    }
    const pipingGeo = makeTaperedTube(pipingPts, 0.0042 * S, ringSegs, 6, { closed: true });
    const pipingMesh = makeMesh('macaron_cream_piping', pipingGeo, matBrass);
    seatSwivelPivot.add(pipingMesh);
    pipingGeo.dispose();

    // ---- 3. Optional Curved Macaron Backrest & Brass Rear Spine ----
    let backrestGroup = null;
    if (hasBackrest) {
        backrestGroup = new THREE.Group();
        backrestGroup.name = 'chair_backrest_assembly';
        seatSwivelPivot.add(backrestGroup);

        const backRelY = relY(L.backCenterY);
        const spineSpreadX = L.rSeat * 0.44;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * spineSpreadX;
            const spinePts = [
                [sx * 0.85, relY(L.apronY + 0.006 * S), -L.rSeat * 0.50],
                [sx * 0.96, relY(L.lowerShellBotY + 0.015 * S), -L.rSeat * 0.90],
                [sx, relY(L.upperShellTopY + 0.04 * S), -L.rSeat * 1.02],
                [sx * 0.96, backRelY - 0.02 * S, L.backCenterZ - 0.032 * S]
            ];
            const spineGeo = makeTaperedTube(spinePts, [0.0125 * S, 0.012 * S, 0.0115 * S, 0.0105 * S], 14, 8);
            const spineMesh = markNamedPart(makeMesh(`chair_back_spine_${tag}`, spineGeo, matBrass));
            backrestGroup.add(spineMesh);
            spineGeo.dispose();

            const lowBracket = makeMesh(`chair_spine_mount_low_${tag}`, makeRoundedBox(0.040 * S, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.5), matBrass);
            lowBracket.position.set(sx * 0.85, relY(L.apronY + 0.006 * S), -L.rSeat * 0.50);
            const upBracket = makeMesh(`chair_spine_mount_up_${tag}`, makeRoundedBox(0.044 * S, 0.056 * S, 0.028 * S, 0.008 * S, 1, 2.4), matBrass);
            upBracket.position.set(sx * 0.96, backRelY - 0.02 * S, L.backCenterZ - 0.034 * S);
            upBracket.rotation.y = -sgn * 0.24;
            backrestGroup.add(lowBracket, upBracket);
        }

        // Curved Macaron Sandwich Backrest (Front Pastel Shell + Cream Mid Layer + Rear Pastel Shell)
        const backFrontGeo = makeCurvedPatch(L.backW, L.backH, 0.036 * S, -0.52, 0.14, { segX: 12, segY: 8, oval: 0.72 });
        const backFrontMesh = markNamedPart(makeMesh('macaron_back_front', backFrontGeo, matShell));
        backFrontMesh.position.set(0, backRelY, L.backCenterZ + 0.020 * S);

        const backCreamGeo = makeCurvedPatch(L.backW * 0.95, L.backH * 0.92, 0.026 * S, -0.52, 0.14, { segX: 12, segY: 8, oval: 0.72 });
        const backCreamMesh = makeMesh('macaron_back_cream', backCreamGeo, matCream);
        backCreamMesh.position.set(0, backRelY, L.backCenterZ);

        const backRearGeo = makeCurvedPatch(L.backW * 0.98, L.backH * 0.98, 0.032 * S, -0.52, 0.14, { segX: 12, segY: 8, oval: 0.72 });
        const backRearMesh = markNamedPart(makeMesh('macaron_back_rear', backRearGeo, matPied));
        backRearMesh.position.set(0, backRelY, L.backCenterZ - 0.018 * S);

        backrestGroup.add(backFrontMesh, backCreamMesh, backRearMesh);
        backFrontGeo.dispose();
        backCreamGeo.dispose();
        backRearGeo.dispose();

        // Rear Artisan Brass Medallion & Circular Patisserie Decal (Back 3/4 Polish)
        const rMedallion = 0.044 * S;
        const medalGeo = makeLatheProfile([
            [0, -0.008 * S],
            [rMedallion, -0.008 * S],
            [rMedallion, 0.004 * S],
            [rMedallion * 0.88, 0.008 * S],
            [0, 0.008 * S]
        ], radialMed);
        const medalMesh = markNamedPart(makeMesh('chair_rear_medallion', medalGeo, matBrass));
        medalMesh.rotation.x = -Math.PI * 0.5;
        medalMesh.position.set(0, backRelY, L.backCenterZ - 0.038 * S);
        backrestGroup.add(medalMesh);
        medalGeo.dispose();

        const decalDiam = rMedallion * 1.62;
        mountSurfaceDecal('chair_rear_badge_decal', medalMesh, matBadgeDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: medalMesh
        });
    }

    // ---- 4. Optional Sculpted Brass & Padded Macaron Armrests ----
    if (hasArmrests) {
        const armRelY = relY(L.armY);
        const lowRelY = relY(L.apronY + 0.008 * S);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.armX;
            const armPts = hasBackrest
                ? [
                    [sgn * L.rApron * 0.78, lowRelY, L.rSeat * 0.24],
                    [ax, relY(L.upperShellTopY - 0.01 * S), L.rSeat * 0.34],
                    [ax, armRelY, L.rSeat * 0.28],
                    [ax, armRelY, -L.rSeat * 0.42],
                    [sgn * L.backW * 0.43, armRelY + 0.02 * S, L.backCenterZ + 0.01 * S]
                ]
                : [
                    [sgn * L.rApron * 0.78, lowRelY, L.rSeat * 0.30],
                    [ax, relY(L.upperShellTopY), L.rSeat * 0.36],
                    [ax, armRelY, L.rSeat * 0.24],
                    [ax, armRelY, -L.rSeat * 0.28],
                    [ax, relY(L.upperShellTopY), -L.rSeat * 0.40],
                    [sgn * L.rApron * 0.78, lowRelY, -L.rSeat * 0.32]
                ];

            const armTubeGeo = makeTaperedTube(armPts, 0.0105 * S, 16, 8);
            const armTubeMesh = markNamedPart(makeMesh(`chair_arm_frame_${tag}`, armTubeGeo, matBrass));
            seatSwivelPivot.add(armTubeMesh);
            armTubeGeo.dispose();

            const padLen = hasBackrest ? L.rSeat * 0.76 : L.rSeat * 0.62;
            const padZ = hasBackrest ? -L.rSeat * 0.06 : -L.rSeat * 0.02;
            const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.040 * S, padLen, 0.018 * S, 2, 2.3));
            const armPadMesh = markNamedPart(makeMesh(`chair_arm_pad_${tag}`, armPadGeo, matShell));
            armPadMesh.position.set(ax, armRelY + 0.016 * S, padZ);
            seatSwivelPivot.add(armPadMesh);
            armPadGeo.dispose();

            const capGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.014 * S, 0.006 * S, 1, 2.5);
            const capFront = makeMesh(`chair_arm_cap_f_${tag}`, capGeo, matCream);
            capFront.position.set(ax, armRelY + 0.016 * S, padZ + padLen * 0.5 - 0.002 * S);
            const capRear = makeMesh(`chair_arm_cap_b_${tag}`, capGeo, matCream);
            capRear.position.set(ax, armRelY + 0.016 * S, padZ - padLen * 0.5 + 0.002 * S);
            seatSwivelPivot.add(capFront, capRear);
            capGeo.dispose();
        }
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('seat_point', seatSwivelPivot, [0, relY(L.seatY), 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', seatSwivelPivot, [0, relY(L.seatY) + 0.004 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([apronMesh, lowerShellMesh, upperShellMesh], {
        name: 'col_chair_base_seat', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    if (backrestGroup) {
        addAutoCollider(backrestGroup, {
            name: 'col_chair_backrest', type: 'box', parentNode: seatSwivelPivot, layer: 'prop'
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