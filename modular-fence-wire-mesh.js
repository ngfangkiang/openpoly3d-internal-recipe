// Asset: modular_fence_wire_mesh | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Perimeter Wire Mesh Fence

export const meta = {
    id: 'modular_fence_wire_mesh',
    name: 'Modular Wire Mesh Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'wire_mesh', 'perimeter', 'industrial', 'security', 'modular', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_galvanized', options: ['industrial_galvanized', 'tactical_olive', 'hazard_construction'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.2, step: 0.2 },
        meshStyle: { type: 'select', group: 'structure', default: 'diamond_mesh', options: ['diamond_mesh', 'welded_grid', 'heavy_bar'] },
        topTrimStyle: { type: 'select', group: 'structure', default: 'barbed_outrigger', options: ['barbed_outrigger', 'razor_coil', 'flat_cap'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Security Mesh', values: { colorway: 'industrial_galvanized', accentColor: '', wallHeight: 2.4, meshStyle: 'diamond_mesh', topTrimStyle: 'barbed_outrigger', hasWarningSign: true, nightMode: false } },
        compact_min: { label: 'Low Welded Yard Fence', values: { colorway: 'industrial_galvanized', accentColor: '', wallHeight: 2.0, meshStyle: 'welded_grid', topTrimStyle: 'flat_cap', hasWarningSign: false, nightMode: false } },
        grand_max: { label: 'High Razor-Coil Perimeter', values: { colorway: 'tactical_olive', accentColor: '', wallHeight: 3.2, meshStyle: 'diamond_mesh', topTrimStyle: 'razor_coil', hasWarningSign: true, nightMode: false } },
        night_or_state: { label: 'Night Patrol Perimeter', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', wallHeight: 2.6, meshStyle: 'welded_grid', topTrimStyle: 'barbed_outrigger', hasWarningSign: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard Heavy-Bar Barrier', values: { colorway: 'hazard_construction', accentColor: '#00E5FF', wallHeight: 2.8, meshStyle: 'heavy_bar', topTrimStyle: 'razor_coil', hasWarningSign: false, nightMode: false } }
    },
    relatedAssets: ['modular_fence_security_gate', 'modular_fence_corner_post', 'concrete_jersey_barrier', 'industrial_security_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_galvanized', 'tactical_olive', 'hazard_construction'], 'industrial_galvanized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.0, 3.2, 2.4);
    const meshStyle = pick(options.meshStyle, ['diamond_mesh', 'welded_grid', 'heavy_bar'], 'diamond_mesh');
    const topTrimStyle = pick(options.topTrimStyle, ['barbed_outrigger', 'razor_coil', 'flat_cap'], 'barbed_outrigger');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, meshStyle, topTrimStyle, hasWarningSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_galvanized: {
            concrete: '#7D848D',
            frame: '#5A6470',
            mesh: '#B8C4D0',
            darkIron: '#363D46',
            hazard: '#E5A93B',
            beacon: '#FF9E2C'
        },
        tactical_olive: {
            concrete: '#6F7570',
            frame: '#4B5947',
            mesh: '#9AA69E',
            darkIron: '#2E3430',
            hazard: '#D49A3A',
            beacon: '#FF9E2C'
        },
        hazard_construction: {
            concrete: '#82878F',
            frame: '#D98E2B',
            mesh: '#B4BFC9',
            darkIron: '#32373F',
            hazard: '#F2B830',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_galvanized;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        tileW: 2.0,
        wallHeight,
        curbH: 0.22,
        curbD: 0.28,
        copingH: 0.048,
        postX: 0.915,
        postW: 0.105,
        postD: 0.105,
        baseplateW: 0.15,
        baseplateH: 0.032,
        baseplateD: 0.16,
        frameBotY: 0.34,
        frameTopY: wallHeight - 0.07,
        frameRailThick: 0.052,
        frameRailDepth: 0.056,
        frameOuterHalfW: 0.84,
        rWire: 0.0085,
        rHeavyBar: 0.015,
        rStrand: 0.007,
        rCoil: 0.009,
        rBolt: 0.012,
        rConduit: 0.013,
        outriggerH: 0.36,
        outriggerZ: 0.24,
        sm: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.wallHeight + (topTrimStyle === 'flat_cap' ? 0.12 : L.outriggerH + 0.15)];
    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: aoRange,
        microKind: 'stone',
        weathering: weatherMode
    });
    const matFrame = makeMat('mat_fence_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.38,
        hdrMetalness: 0.68,
        aoYRange: aoRange,
        microKind: 'panel_lines',
        weathering: weatherMode
    });
    const matMesh = makeMat('mat_fence_mesh', 'metal_hardware', {
        color: pal.mesh,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: weatherMode
    });
    const matDarkIron = makeMat('mat_fence_dark_iron', 'secondary_trim', {
        color: pal.darkIron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84,
        aoYRange: aoRange,
        microKind: 'metal',
        weathering: weatherMode
    });
    const matHazard = makeMat('mat_fence_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.42,
        metalness: 0.12,
        weathering: weatherMode
    });
    const matBeaconGlass = makeMat('mat_fence_beacon_glass', 'glass_clear', {
        color: '#D8EEFF',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matBeaconCore = makeMat('mat_fence_beacon_core', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.75 : 0.28,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_fence_warning_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C138';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#1E232A';
        const stripeH = Math.round(h * 0.18);
        ctx.fillRect(0, 0, w, stripeH);
        ctx.fillRect(0, h - stripeH, w, stripeH);

        ctx.fillStyle = '#F2C138';
        for (let sx = -stripeH; sx < w + stripeH; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 22, 0);
            ctx.lineTo(sx + 6, stripeH);
            ctx.lineTo(sx - 16, stripeH);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(sx, h - stripeH);
            ctx.lineTo(sx + 22, h - stripeH);
            ctx.lineTo(sx + 6, h);
            ctx.lineTo(sx - 16, h);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, stripeH + 10, w - 24, h - stripeH * 2 - 20);

        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, h * 0.44, w - 56);

        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AUTHORIZED ACCESS ONLY', w * 0.5, h * 0.65, w - 60);
    }, { width: 512, height: 320, roughness: 0.46, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_galvanized;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_frame) matByName.mat_fence_frame.color.set(p.frame);
        if (matByName.mat_fence_mesh) matByName.mat_fence_mesh.color.set(p.mesh);
        if (matByName.mat_fence_dark_iron) matByName.mat_fence_dark_iron.color.set(p.darkIron);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_beacon_core) {
            matByName.mat_fence_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_fence_beacon_core, bHex, 0.28);
            setNightEmissive(matByName.mat_fence_beacon_core, bHex, 1.75);
        }
    });

    // 1. Concrete Foundation Curb (Exact 2.000m Mating Width with Flat X Ends)
    const curbGeo = makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: L.sm, flatAxes: ['x'] });
    const curbMesh = markNamedPart(makeMesh('fence_concrete_curb', curbGeo, matConcrete));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.008, L.copingH, L.curbD + 0.036, 0.012, 2, L.sm));
    const copingMesh = markNamedPart(makeMesh('fence_curb_coping', copingGeo, matConcrete));
    copingMesh.position.set(0, L.curbH + L.copingH * 0.5 - 0.008, 0);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    const curbTopY = L.curbH + L.copingH - 0.008;

    // Subtle anti-tiling concrete expansion ribs on front & back of curb
    const curbRibGeo = makeRoundedBox(0.06, L.curbH * 0.72, 0.018, 0.006, 1, 2.4);
    for (const [ri, rx] of [-0.46, 0.42].entries()) {
        const zTilt = (rand() - 0.5) * 0.012;
        const ribF = makeMesh(`curb_rib_f_${ri + 1}`, curbRibGeo, matConcrete);
        ribF.position.set(rx, L.curbH * 0.44, L.curbD * 0.5 + 0.004);
        ribF.rotation.z = zTilt;
        const ribB = makeMesh(`curb_rib_b_${ri + 1}`, curbRibGeo, matConcrete);
        ribB.position.set(rx + 0.08, L.curbH * 0.44, -L.curbD * 0.5 - 0.004);
        ribB.rotation.z = -zTilt;
        animGroup.add(ribF, ribB);
    }
    curbRibGeo.dispose();

    // 2. Vertical Steel Posts, Flange Baseplates, Anchor Bolts & Post Caps (Strictly inset |x| <= 0.990m)
    const postH = L.wallHeight - curbTopY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 2, L.sm));
    const baseplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseplateW, L.baseplateH, L.baseplateD, 0.008, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.042, L.postD + 0.024, 0.012, 2, L.sm));
    const collarGeo = makeRoundedBox(L.postW + 0.028, 0.056, L.postD + 0.028, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const baseplate = markNamedPart(makeMesh(`post_baseplate_${tag}`, baseplateGeo, matDarkIron));
        baseplate.position.set(px, curbTopY + L.baseplateH * 0.5 - 0.006, 0);
        animGroup.add(baseplate);

        for (const [bi, [bx, bz]] of [[-0.052, -0.056], [0.052, -0.056], [-0.052, 0.056], [0.052, 0.056]].entries()) {
            const bolt = makeMesh(`post_bolt_${tag}_${bi + 1}`, boltGeo, matMesh);
            bolt.position.set(px + bx, curbTopY + L.baseplateH + 0.002, bz);
            animGroup.add(bolt);
        }

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matFrame));
        post.position.set(px, curbTopY + postH * 0.5, 0);
        animGroup.add(post);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, postCapGeo, matDarkIron));
        cap.position.set(px, L.wallHeight + 0.012, 0);
        animGroup.add(cap);

        // 3 Heavy U-Clamp Mounting Collars per post bridging post -> mesh panel frame
        const clampYs = [L.frameBotY + 0.09, (L.frameBotY + L.frameTopY) * 0.5, L.frameTopY - 0.09];
        for (const [ci, cy] of clampYs.entries()) {
            const collar = makeMesh(`post_clamp_${tag}_${ci + 1}`, collarGeo, matDarkIron);
            collar.position.set(px, cy, 0);
            animGroup.add(collar);

            const lug = makeMesh(`post_lug_${tag}_${ci + 1}`, makeRoundedBox(0.068, 0.044, 0.068, 0.006, 1, 2.5), matDarkIron);
            lug.position.set(px - sgn * (L.postW * 0.5 + 0.018), cy, 0);
            animGroup.add(lug);
        }
    }
    postGeo.dispose();
    baseplateGeo.dispose();
    boltGeo.dispose();
    postCapGeo.dispose();
    collarGeo.dispose();

    // 3. Perimeter Steel Mesh Frame (Top/Bottom/Side Rails + Corner Gussets + Mid Stiffener)
    const frameW = L.frameOuterHalfW * 2;
    const frameH = L.frameTopY - L.frameBotY;
    const frameMidY = (L.frameBotY + L.frameTopY) * 0.5;

    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, L.frameRailThick, L.frameRailDepth, 0.010, 2, L.sm));
    const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailThick, frameH - L.frameRailThick * 0.4, L.frameRailDepth, 0.010, 2, L.sm));

    const topRail = markNamedPart(makeMesh('mesh_frame_top', hRailGeo, matFrame));
    topRail.position.set(0, L.frameTopY - L.frameRailThick * 0.5, 0);
    const botRail = markNamedPart(makeMesh('mesh_frame_bottom', hRailGeo, matFrame));
    botRail.position.set(0, L.frameBotY + L.frameRailThick * 0.5, 0);
    animGroup.add(topRail, botRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vRail = markNamedPart(makeMesh(`mesh_frame_side_${tag}`, vRailGeo, matFrame));
        vRail.position.set(sgn * (L.frameOuterHalfW - L.frameRailThick * 0.5), frameMidY, 0);
        animGroup.add(vRail);
    }
    hRailGeo.dispose();
    vRailGeo.dispose();

    // Horizontal Mid-Height Structural Transom Bar (offset slightly proud in Z for crisp silhouette)
    const midBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW - L.frameRailThick * 0.6, 0.042, L.frameRailDepth + 0.014, 0.008, 1, 2.5));
    const midBar = markNamedPart(makeMesh('mesh_frame_mid_bar', midBarGeo, matDarkIron));
    midBar.position.set(0, frameMidY, 0);
    animGroup.add(midBar);
    midBarGeo.dispose();

    // 4 Corner Steel Gusset Plates (protruding >= 0.008m on Z to avoid coplanar Z-fighting)
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.14, 0], [0, 0.14]], L.frameRailDepth + 0.016, 0.006, { axis: 'z', cornerRadius: 0.008 });
    const cornerSpecs = [
        ['bl', -1, -1, 0],
        ['br', 1, -1, Math.PI * 0.5],
        ['tr', 1, 1, Math.PI],
        ['tl', -1, 1, -Math.PI * 0.5]
    ];
    for (const [ctag, sx, sy, rotZ] of cornerSpecs) {
        const gMesh = makeMesh(`frame_gusset_${ctag}`, gussetGeo, matDarkIron);
        gMesh.position.set(
            sx * (L.frameOuterHalfW - L.frameRailThick * 0.7),
            sy > 0 ? (L.frameTopY - L.frameRailThick * 0.7) : (L.frameBotY + L.frameRailThick * 0.7),
            0
        );
        gMesh.rotation.z = rotZ;
        animGroup.add(gMesh);
    }
    gussetGeo.dispose();

    // 4. Inner 3D Wire Mesh Geometry (Diamond Chain-Link / Welded Grid / Heavy Security Bars)
    const xMin = -L.frameOuterHalfW + L.frameRailThick * 0.75;
    const xMax = L.frameOuterHalfW - L.frameRailThick * 0.75;
    const yMin = L.frameBotY + L.frameRailThick * 0.75;
    const yMax = L.frameTopY - L.frameRailThick * 0.75;

    if (meshStyle === 'diamond_mesh') {
        const pitch = 0.24;
        const spanW = xMax - xMin;
        const spanH = yMax - yMin;
        const cMin = yMin - xMax;
        const cMax = yMax - xMin;
        let idxA = 0;
        for (let c = cMin + pitch * 0.5; c < cMax; c += pitch) {
            const xa = Math.max(xMin, yMin - c);
            const xb = Math.min(xMax, yMax - c);
            if (xb - xa < 0.06) continue;
            idxA++;
            makeStrutBetween(
                `wire_diag_a_${idxA}`,
                [xa, xa + c, 0.008],
                [xb, xb + c, 0.008],
                L.rWire,
                matMesh,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }
        const dMin = yMin + xMin;
        const dMax = yMax + xMax;
        let idxB = 0;
        for (let d = dMin + pitch * 0.5; d < dMax; d += pitch) {
            const xa = Math.max(xMin, d - yMax);
            const xb = Math.min(xMax, d - yMin);
            if (xb - xa < 0.06) continue;
            idxB++;
            makeStrutBetween(
                `wire_diag_b_${idxB}`,
                [xa, d - xa, -0.008],
                [xb, d - xb, -0.008],
                L.rWire,
                matMesh,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }
        // Subtle tension wire clips along top & bottom frame
        const clipGeo = makeRoundedBox(0.024, 0.028, 0.032, 0.004, 1, 2.4);
        for (let ti = 0; ti < 4; ti++) {
            const tx = xMin + (spanW * (ti + 0.5)) / 4;
            const clip = makeMesh(`wire_tension_clip_${ti + 1}`, clipGeo, matDarkIron);
            clip.position.set(tx, yMin + spanH * 0.5, 0);
            animGroup.add(clip);
        }
        clipGeo.dispose();
    } else if (meshStyle === 'welded_grid') {
        const vCols = 8;
        const hRows = Math.max(6, Math.round((yMax - yMin) / 0.22));
        for (let i = 1; i < vCols; i++) {
            const wx = xMin + ((xMax - xMin) * i) / vCols;
            makeStrutBetween(
                `wire_grid_v_${i}`,
                [wx, yMin, -0.008],
                [wx, yMax, -0.008],
                L.rWire * 1.15,
                matMesh,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }
        for (let j = 1; j < hRows; j++) {
            const wy = yMin + ((yMax - yMin) * j) / hRows;
            if (Math.abs(wy - frameMidY) < 0.05) continue;
            makeStrutBetween(
                `wire_grid_h_${j}`,
                [xMin, wy, 0.008],
                [xMax, wy, 0.008],
                L.rWire * 1.15,
                matMesh,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }
    } else {
        // heavy_bar: Industrial reinforced vertical security bars + twin cross-braces
        const barCount = 9;
        for (let i = 1; i <= barCount; i++) {
            const bx = xMin + ((xMax - xMin) * i) / (barCount + 1);
            makeStrutBetween(
                `security_bar_v_${i}`,
                [bx, yMin, 0],
                [bx, yMax, 0],
                L.rHeavyBar,
                matMesh,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );
        }
        makeStrutBetween('security_brace_x1', [xMin + 0.04, yMin + 0.04, 0.022], [xMax - 0.04, yMax - 0.04, 0.022], 0.012, matDarkIron, { embed: 0.016, radialSeg: 6, parent: animGroup });
        makeStrutBetween('security_brace_x2', [xMin + 0.04, yMax - 0.04, -0.022], [xMax - 0.04, yMin + 0.04, -0.022], 0.012, matDarkIron, { embed: 0.016, radialSeg: 6, parent: animGroup });
    }

    // 5. Top Security Trim (Barbed Outrigger / Razor Coil / Flat Cap) — All strictly within |x| <= 0.996m
    if (topTrimStyle === 'barbed_outrigger' || topTrimStyle === 'razor_coil') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const armBase = [px, L.wallHeight - 0.02, 0];
            const armTip = [px, L.wallHeight + L.outriggerH, L.outriggerZ];
            makeStrutBetween(`outrigger_arm_${tag}`, armBase, armTip, 0.024, matDarkIron, { embed: 0.018, radialSeg: 8, parent: animGroup });

            if (topTrimStyle === 'razor_coil') {
                const armBackTip = [px, L.wallHeight + L.outriggerH * 0.92, -L.outriggerZ * 0.85];
                makeStrutBetween(`outrigger_arm_back_${tag}`, armBase, armBackTip, 0.022, matDarkIron, { embed: 0.018, radialSeg: 8, parent: animGroup });
            }
        }

        const strandSpanX = L.postX + 0.01;
        if (topTrimStyle === 'barbed_outrigger') {
            const barbGeo = makeRoundedBox(0.014, 0.046, 0.014, 0.003, 1, 2.2);
            for (const [si, frac] of [0.36, 0.68, 0.96].entries()) {
                const sy = L.wallHeight + L.outriggerH * frac;
                const sz = L.outriggerZ * frac;
                makeStrutBetween(
                    `barbed_strand_${si + 1}`,
                    [-strandSpanX, sy, sz],
                    [strandSpanX, sy, sz],
                    L.rStrand,
                    matMesh,
                    { embed: 0.012, radialSeg: 6, parent: animGroup }
                );
                for (let bi = 0; bi < 6; bi++) {
                    const bx = -0.78 + bi * 0.31 + (si % 2) * 0.08;
                    const barb = makeMesh(`barb_spike_${si + 1}_${bi + 1}`, barbGeo, matMesh);
                    barb.position.set(bx, sy, sz);
                    barb.rotation.set(0.65, 0, (bi % 2 === 0 ? 1 : -1) * 0.72);
                    animGroup.add(barb);
                }
            }
            barbGeo.dispose();
        } else {
            // Concertina Razor Coil Helix spanning x in [-0.91, +0.91]
            const coilPts = [];
            const coilSteps = 68;
            const coilTurns = 5.5;
            const coilCenterY = L.wallHeight + L.outriggerH * 0.64;
            const coilRadY = 0.165;
            const coilRadZ = 0.155;
            for (let i = 0; i <= coilSteps; i++) {
                const t = i / coilSteps;
                const ang = t * Math.PI * 2 * coilTurns;
                const cx = -0.91 + t * 1.82;
                const cy = coilCenterY + Math.sin(ang) * coilRadY;
                const cz = Math.cos(ang) * coilRadZ;
                coilPts.push([cx, cy, cz]);
            }
            const coilGeo = makeTaperedTube(coilPts, L.rCoil, 64, 6, { profile: 'round' });
            const coilMesh = markNamedPart(makeMesh('fence_razor_coil', coilGeo, matMesh));
            animGroup.add(coilMesh);
            coilGeo.dispose();

            // Support guide wire through coil bottom
            makeStrutBetween(
                'coil_guide_wire',
                [-strandSpanX, coilCenterY - coilRadY * 0.85, 0],
                [strandSpanX, coilCenterY - coilRadY * 0.85, 0],
                L.rStrand,
                matDarkIron,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    } else {
        // flat_cap: Clean heavy-duty industrial top bumper rail + hazard corner collars
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.044, 0.096, 0.012, 2, L.sm));
        const bumper = markNamedPart(makeMesh('fence_flat_top_bumper', bumperGeo, matHazard));
        bumper.position.set(0, L.wallHeight + 0.022, 0);
        animGroup.add(bumper);
        bumperGeo.dispose();
    }

    // 6. Asymmetric Security Beacon, Armored Conduit & Junction Box (Mounted inboard/front of Left Post, |x| <= 0.96m)
    const jboxX = L.postX - L.postW * 0.5 - 0.068;
    const jboxY = curbTopY + 0.58;
    const jboxGeo = makeRecessedPanel(0.11, 0.16, 0.09, 0.016, 0.018, 0.008, { upAxis: '+z' });
    const jboxMesh = markNamedPart(makeMesh('security_junction_box', jboxGeo, matDarkIron));
    jboxMesh.position.set(jboxX, jboxY, 0.012);
    animGroup.add(jboxMesh);
    jboxGeo.dispose();

    const conduitTopY = L.wallHeight - 0.24;
    makeStrutBetween(
        'security_conduit_pipe',
        [jboxX + 0.018, jboxY + 0.06, 0.018],
        [jboxX + 0.018, conduitTopY, 0.018],
        L.rConduit,
        matMesh,
        { embed: 0.016, radialSeg: 6, parent: animGroup }
    );

    const beaconArm = makeMesh('beacon_mount_arm', makeRoundedBox(0.056, 0.056, 0.14, 0.008, 1, 2.5), matDarkIron);
    beaconArm.position.set(L.postX - 0.06, conduitTopY, 0.08);
    animGroup.add(beaconArm);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.054, 0.028], [0.046, 0.044], [0, 0.044]], 12);
    const beaconBase = markNamedPart(makeMesh('security_beacon_base', beaconBaseGeo, matDarkIron));
    beaconBase.position.set(L.postX - 0.06, conduitTopY + 0.022, 0.125);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const coreGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.032, 0.038], [0.022, 0.068], [0, 0.072]], 10);
    const beaconCore = markNamedPart(makeMesh('security_beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(L.postX - 0.06, conduitTopY + 0.062, 0.125);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([[0, 0], [0.046, 0], [0.048, 0.052], [0.038, 0.086], [0.016, 0.102], [0, 0.105]], 12);
    const beaconDome = markNamedPart(makeMesh('security_beacon_dome', domeGeo, matBeaconGlass, false));
    beaconDome.position.set(L.postX - 0.06, conduitTopY + 0.060, 0.125);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    // 7. Optional Industrial Warning Sign (Front Plate + 512px Canvas Decal + Rear Mounting Straps)
    if (hasWarningSign) {
        const signW = 0.56;
        const signH = 0.35;
        const signY = Math.min(frameMidY + 0.24, L.frameTopY - 0.28);
        const signX = -0.08;

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.024, 0.008, 2, 2.5));
        const signPlate = markNamedPart(makeMesh('fence_warning_sign_plate', plateGeo, matHazard));
        signPlate.position.set(signX, signY, 0.028);
        animGroup.add(signPlate);
        plateGeo.dispose();

        mountSurfaceDecal('fence_warning_sign_decal', signPlate, signDecalMat, [signW - 0.032, signH - 0.028], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        // Rear steel clamping straps & corner bolts for back-3/4 mechanical storytelling
        const strapGeo = makeRoundedBox(signW * 0.86, 0.036, 0.022, 0.005, 1, 2.4);
        for (const [si, sy] of [-signH * 0.28, signH * 0.28].entries()) {
            const strap = makeMesh(`sign_rear_strap_${si + 1}`, strapGeo, matDarkIron);
            strap.position.set(signX, signY + sy, -0.020);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const rivetGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.056, 6);
        for (const [ri, [rx, ry]] of [[-0.22, -0.11], [0.22, -0.11], [-0.22, 0.11], [0.22, 0.11]].entries()) {
            const rMesh = makeMesh(`sign_clamp_bolt_${ri + 1}`, rivetGeo, matDarkIron);
            rMesh.rotation.x = Math.PI * 0.5;
            rMesh.position.set(signX + rx, signY + ry, 0.004);
            animGroup.add(rMesh);
        }
        rivetGeo.dispose();
    }

    // 8. Modular 2.000m Grid Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-L.postX, Math.min(1.55, L.wallHeight - 0.35), L.postD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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