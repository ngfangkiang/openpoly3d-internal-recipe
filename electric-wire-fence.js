// Asset: electric_wire_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m high-voltage security perimeter fence with ribbed ceramic insulators, energizer unit, hazard signage & configurable overhang trim.
export const meta = {
    id: 'electric_wire_fence',
    name: 'Electric Wire Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'high_voltage_hazard'],
    sceneTags: ['fence', 'electric', 'wire', 'security', 'perimeter', 'industrial', 'hazard', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_hazard', options: ['industrial_hazard', 'military_olive', 'facility_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        wireRows: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'angled_razor', options: ['angled_razor', 'double_y_arm', 'flat_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hazard Razor Fence', values: { colorway: 'industrial_hazard', accentColor: '', wallHeight: 2.6, wireRows: 6, topTrimStyle: 'angled_razor', nightMode: false } },
        compact_min: { label: 'Low Facility Perimeter', values: { colorway: 'facility_slate', accentColor: '', wallHeight: 2.2, wireRows: 4, topTrimStyle: 'flat_cap', nightMode: false } },
        grand_max: { label: 'Max-Security Y-Arm', values: { colorway: 'military_olive', accentColor: '', wallHeight: 3.0, wireRows: 8, topTrimStyle: 'double_y_arm', nightMode: false } },
        night_or_state: { label: 'Live High-Voltage Night', values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', wallHeight: 2.6, wireRows: 7, topTrimStyle: 'angled_razor', nightMode: true } },
        alt_silhouette: { label: 'Slate Double-Overhang', values: { colorway: 'facility_slate', accentColor: '#FF9E2C', wallHeight: 2.8, wireRows: 5, topTrimStyle: 'double_y_arm', nightMode: false } }
    },
    relatedAssets: ['electric_security_gate', 'perimeter_watchtower', 'concrete_jersey_barrier', 'high_voltage_transformer_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_hazard', 'military_olive', 'facility_slate'], 'industrial_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.0, 2.6);
    const wireRows = clampInt(options.wireRows, 4, 8, 6);
    const topTrimStyle = pick(options.topTrimStyle, ['angled_razor', 'double_y_arm', 'flat_cap'], 'angled_razor');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, wireRows, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_hazard: { concrete: '#7D848E', post: '#4A535E', iron: '#2F3640', wire: '#C2CCD6', ceramic: '#E8EEF2', hazard: '#E5A924', glow: '#FF9E2C' },
        military_olive: { concrete: '#7A7D74', post: '#4C5947', iron: '#2E342D', wire: '#B8C0B4', ceramic: '#DCD8CC', hazard: '#C88D2A', glow: '#FF5A36' },
        facility_slate: { concrete: '#868F9A', post: '#586575', iron: '#333C48', wire: '#CBD5E0', ceramic: '#EDF4F8', hazard: '#D98E2B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOverhang = topTrimStyle !== 'flat_cap';
    const postH = hasOverhang ? wallHeight - 0.34 : wallHeight - 0.06;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.26,
        curbD: 0.36,
        curbCapH: 0.05,
        postX: 0.88,
        postW: 0.11,
        postD: 0.13,
        postH,
        lowRailY: 0.56,
        topRailY: postH - 0.10,
        wireZ: 0.088,
        wireStartY: 0.68,
        wireEndY: postH - 0.18,
        rWire: 0.008,
        rInsulator: 0.026,
        rBolt: 0.014,
        rConduit: 0.018,
        rCoil: 0.13,
        boxX: -0.68,
        boxY: 1.04,
        boxW: 0.24,
        boxH: 0.32,
        boxD: 0.15,
        signX: 0.24,
        signY: 0.26 + (postH - 0.26) * 0.54,
        signW: 0.44,
        signH: 0.30,
        signD: 0.022,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matPost = makeMat('mat_fence_post', 'primary_surface', {
        color: pal.post, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_fence_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06
    });
    const matHazard = makeMat('mat_fence_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.08
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSignFront = makeCanvasDecal('mat_hv_sign_front', (ctx, w, h) => {
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#181C22';
        ctx.lineWidth = 22;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#181C22';
        ctx.fillRect(34, 34, w - 68, 86);
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DANGER', w * 0.5, 79, w - 96);
        ctx.fillStyle = '#181C22';
        ctx.beginPath();
        ctx.moveTo(w * 0.53, 134);
        ctx.lineTo(w * 0.41, 212);
        ctx.lineTo(w * 0.49, 212);
        ctx.lineTo(w * 0.45, 276);
        ctx.lineTo(w * 0.59, 194);
        ctx.lineTo(w * 0.51, 194);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, 322, w - 76);
    }, { width: 512, height: 384, roughness: 0.44, metalness: 0.04, transparent: false });

    const matSignBack = makeCanvasDecal('mat_hv_sign_back', (ctx, w, h) => {
        ctx.fillStyle = '#58626E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 14;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#DCE3EB';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-GRID 20KV', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('AUTHORIZED ONLY', w * 0.5, h * 0.64, w - 72);
    }, { width: 512, height: 384, roughness: 0.52, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_ceramic) matByName.mat_fence_ceramic.color.set(p.ceramic);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.32);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    const curbMesh = markNamedPart(makeMesh(
        'fence_base_curb',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const curbCap = markNamedPart(makeMesh(
        'fence_curb_cap',
        makeRoundedBox(L.wallW - 0.012, L.curbCapH, L.curbD - 0.06, 0.010, { segments: 1, smoothness: L.smooth }),
        matConcrete
    ));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5 - 0.008, 0);
    animGroup.add(curbCap);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.curbH + 0.04, L.postD, 0.012, 1, L.smooth));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06, 0.032, L.postD + 0.06, 0.006, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
    const collarGeo = makeRoundedBox(L.postW + 0.026, 0.055, L.postD + 0.026, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`post_shaft_${tag}`, postGeo, matPost));
        post.position.set(px, L.curbH + (L.postH - L.curbH) * 0.5 - 0.01, 0);
        animGroup.add(post);

        const plate = makeMesh(`post_base_plate_${tag}`, basePlateGeo, matIron);
        plate.position.set(px, L.curbH + L.curbCapH + 0.004, 0);
        animGroup.add(plate);

        for (const [bx, bz, bi] of [[-0.058, 0.065, 1], [0.058, 0.065, 2], [-0.058, -0.065, 3], [0.058, -0.065, 4]]) {
            const bolt = makeMesh(`post_bolt_${tag}_${bi}`, boltGeo, matIron);
            bolt.position.set(px + bx, L.curbH + L.curbCapH + 0.024, bz);
            animGroup.add(bolt);
        }

        const midCollar = makeMesh(`post_mid_collar_${tag}`, collarGeo, matIron);
        midCollar.position.set(px, (L.lowRailY + L.topRailY) * 0.5, 0);
        animGroup.add(midCollar);
    }
    postGeo.dispose();
    basePlateGeo.dispose();
    boltGeo.dispose();
    collarGeo.dispose();

    const lowRail = markNamedPart(makeMesh(
        'rail_bottom',
        makeRoundedBox(L.wallW, 0.058, 0.064, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPost
    ));
    lowRail.position.set(0, L.lowRailY, 0);
    animGroup.add(lowRail);

    const topRail = markNamedPart(makeMesh(
        'rail_top',
        makeRoundedBox(L.wallW, 0.062, 0.068, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPost
    ));
    topRail.position.set(0, L.topRailY, 0);
    animGroup.add(topRail);

    const skirtBarGeo = makeRoundedBox(0.036, L.lowRailY - L.curbH + 0.02, 0.036, 0.006, 1, 2.5);
    for (const [si, sx] of [-0.56, -0.20, 0.20, 0.56].entries()) {
        const bar = makeMesh(`skirt_picket_${si + 1}`, skirtBarGeo, matIron);
        bar.position.set(sx, L.curbH + (L.lowRailY - L.curbH) * 0.5, 0);
        animGroup.add(bar);
    }
    skirtBarGeo.dispose();

    const centerDropper = markNamedPart(makeMesh(
        'center_dropper_bar',
        makeRoundedBox(0.034, L.topRailY - L.lowRailY + 0.04, 0.032, 0.006, 1, 2.5),
        matIron
    ));
    centerDropper.position.set(0, (L.lowRailY + L.topRailY) * 0.5, 0.036);
    animGroup.add(centerDropper);

    const insulatorGeo = makeLatheProfile([
        [0, 0.0],
        [0.016, 0.0],
        [0.016, 0.010],
        [L.rInsulator, 0.016],
        [0.015, 0.024],
        [L.rInsulator, 0.032],
        [0.015, 0.040],
        [L.rInsulator * 0.85, 0.048],
        [0.014, 0.056],
        [0, 0.056]
    ], 8);
    const wireGeo = new THREE.CylinderGeometry(L.rWire, L.rWire, L.wallW, 6);
    wireGeo.rotateZ(Math.PI * 0.5);
    const clipGeo = makeRoundedBox(0.048, 0.028, 0.032, 0.005, 1, 2.4);

    for (let i = 0; i < wireRows; i++) {
        const t = wireRows > 1 ? i / (wireRows - 1) : 0.5;
        const wy = L.wireStartY + t * (L.wireEndY - L.wireStartY);

        const strand = makeMesh(`wire_strand_${i + 1}`, wireGeo, matWire);
        strand.position.set(0, wy, L.wireZ);
        animGroup.add(strand);

        const midClip = makeMesh(`wire_center_clip_${i + 1}`, clipGeo, matCeramic);
        midClip.position.set(0, wy, L.wireZ - 0.018);
        animGroup.add(midClip);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const ins = makeMesh(`insulator_${tag}_${i + 1}`, insulatorGeo, matCeramic);
            ins.rotation.x = Math.PI * 0.5;
            ins.position.set(sgn * L.postX, wy, L.postD * 0.5 - 0.012);
            animGroup.add(ins);
        }
    }
    insulatorGeo.dispose();
    wireGeo.dispose();
    clipGeo.dispose();

    const buildRazorCoil = (centerY, centerZ, name) => {
        const pts = [];
        const turns = 7.5;
        const steps = 46;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const ang = u * turns * Math.PI * 2;
            const x = -0.90 + u * 1.80;
            const y = centerY + Math.sin(ang) * L.rCoil;
            const z = centerZ + Math.cos(ang) * L.rCoil;
            pts.push([x, y, z]);
        }
        const coilGeo = makeTaperedTube(pts, 0.011, 48, 5, { profile: 'round', capEnds: true });
        const coilMesh = markNamedPart(makeMesh(name, coilGeo, matWire));
        animGroup.add(coilMesh);
    };

    if (topTrimStyle === 'angled_razor') {
        const gussetGeo = makeBeveledExtrude([[0, 0], [0.12, 0], [0, 0.14]], 0.036, 0.005, { axis: 'x', cornerRadius: 0.006 });
        const topWireGeo = new THREE.CylinderGeometry(L.rWire * 0.95, L.rWire * 0.95, L.wallW, 6);
        topWireGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const arm = markNamedPart(makeStrutBetween(
                `overhang_arm_${tag}`,
                [px, L.postH - 0.04, 0.0],
                [px, L.wallH - 0.04, 0.34],
                [0.034, 0.028], matPost, { embed: 0.02, radialSeg: 8, parent: animGroup }
            ));
            const gusset = makeMesh(`arm_gusset_${tag}`, gussetGeo, matIron);
            gusset.position.set(px, L.postH - 0.08, 0.03);
            animGroup.add(gusset);
            void arm;
        }
        for (const [ti, f] of [0.45, 0.92].entries()) {
            const tw = makeMesh(`top_wire_${ti + 1}`, topWireGeo, matWire);
            tw.position.set(0, L.postH - 0.04 + f * (L.wallH - L.postH), f * 0.34);
            animGroup.add(tw);
        }
        buildRazorCoil(L.postH + 0.15, 0.16, 'razor_coil_helix');
        gussetGeo.dispose();
        topWireGeo.dispose();
    } else if (topTrimStyle === 'double_y_arm') {
        const topWireGeo = new THREE.CylinderGeometry(L.rWire * 0.95, L.rWire * 0.95, L.wallW, 6);
        topWireGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            makeStrutBetween(`overhang_arm_fwd_${tag}`, [px, L.postH - 0.04, 0.0], [px, L.wallH - 0.04, 0.28], [0.032, 0.026], matPost, { embed: 0.02, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`overhang_arm_aft_${tag}`, [px, L.postH - 0.04, 0.0], [px, L.wallH - 0.04, -0.28], [0.032, 0.026], matPost, { embed: 0.02, radialSeg: 8, parent: animGroup });
        }
        for (const [ti, zDir] of [1, -1].entries()) {
            for (const [fi, f] of [0.48, 0.92].entries()) {
                const tw = makeMesh(`top_wire_${ti * 2 + fi + 1}`, topWireGeo, matWire);
                tw.position.set(0, L.postH - 0.04 + f * (L.wallH - L.postH), zDir * f * 0.28);
                animGroup.add(tw);
            }
        }
        buildRazorCoil(L.postH + 0.16, 0.0, 'razor_coil_helix');
        topWireGeo.dispose();
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.03, 0.06, L.postD + 0.03, 0.012, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matIron));
            cap.position.set(sgn * L.postX, L.postH + 0.02, 0);
            animGroup.add(cap);
        }
        const topWireGeo = new THREE.CylinderGeometry(L.rWire, L.rWire, L.wallW, 6);
        topWireGeo.rotateZ(Math.PI * 0.5);
        const tw = makeMesh('top_wire_1', topWireGeo, matWire);
        tw.position.set(0, L.postH + 0.02, 0);
        animGroup.add(tw);
        capGeo.dispose();
        topWireGeo.dispose();
    }

    const energizerBox = markNamedPart(makeMesh(
        'energizer_box',
        makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.024, 0.022, 0.008, { upAxis: '+z' }),
        matHazard
    ));
    energizerBox.position.set(L.boxX, L.boxY, 0.015);
    animGroup.add(energizerBox);

    const mountStrapGeo = makeRoundedBox(0.18, 0.034, 0.052, 0.006, 1, 2.4);
    for (const [mi, dy] of [-0.09, 0.09].entries()) {
        const strap = makeMesh(`energizer_mount_${mi + 1}`, mountStrapGeo, matIron);
        strap.position.set(-0.80, L.boxY + dy, 0.012);
        animGroup.add(strap);
    }
    mountStrapGeo.dispose();

    const ledGeo = makeRoundedBox(0.028, 0.028, 0.018, 0.006, 1, 2.4);
    for (const [li, dx] of [-0.045, 0.045].entries()) {
        const led = makeMesh(`energizer_led_${li + 1}`, ledGeo, matGlow, false);
        led.position.set(L.boxX + dx, L.boxY + 0.065, 0.015 + L.boxD * 0.5 - 0.016);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const leverHandle = makeMesh('breaker_lever', makeRoundedBox(0.028, 0.085, 0.028, 0.006, 1, 2.4), matIron);
    leverHandle.position.set(L.boxX + L.boxW * 0.5 + 0.012, L.boxY - 0.02, 0.02);
    leverHandle.rotation.x = 0.35;
    animGroup.add(leverHandle);

    const conduitGeo = makeTaperedTube([
        [L.boxX, L.boxY - L.boxH * 0.5 + 0.02, 0.015],
        [L.boxX, L.curbH + 0.14, 0.015],
        [L.boxX, L.curbH - 0.04, 0.015]
    ], L.rConduit, 12, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('conduit_pipe', conduitGeo, matIron)));

    const feederGeo = makeTaperedTube([
        [L.boxX - 0.04, L.boxY + L.boxH * 0.5 - 0.02, 0.02],
        [L.boxX - 0.10, L.boxY + 0.28, 0.06],
        [-L.postX + 0.02, L.wireEndY, L.wireZ]
    ], 0.010, 14, 6, { capEnds: true });
    animGroup.add(makeMesh('feeder_cable', feederGeo, matIron));

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [L.boxX, L.boxY + L.boxH * 0.5 + 0.055, 0.015], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const beaconBase = makeMesh('beacon_base', makeLatheProfile([[0, -0.065], [0.048, -0.065], [0.052, -0.035], [0.044, -0.018], [0, -0.018]], 10), matIron);
    const beaconBulb = makeMesh('beacon_bulb', makeLatheProfile([[0, -0.02], [0.026, -0.015], [0.028, 0.025], [0.016, 0.048], [0, 0.052]], 10), matGlow, false);
    const beaconDome = makeMesh('beacon_dome', makeLatheProfile([[0, -0.022], [0.042, -0.022], [0.044, 0.032], [0.032, 0.062], [0, 0.070]], 12), matGlass, false);
    const beaconGuard = makeMesh('beacon_guard_ring', new THREE.TorusGeometry(0.048, 0.006, 6, 14), matIron);
    beaconGuard.rotation.x = Math.PI * 0.5;
    beaconGuard.position.set(0, 0.026, 0);
    beaconPivot.add(beaconBase, beaconBulb, beaconDome, beaconGuard);

    const signSupportBar = makeMesh(
        'sign_support_bar',
        makeRoundedBox(0.032, L.topRailY - L.curbH + 0.04, 0.032, 0.006, 1, 2.4),
        matIron
    );
    signSupportBar.position.set(L.signX, L.curbH + (L.topRailY - L.curbH) * 0.5, 0.052);
    animGroup.add(signSupportBar);

    const signPlate = markNamedPart(makeMesh(
        'warning_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.008, 1, 2.4)),
        matPost
    ));
    signPlate.position.set(L.signX, L.signY, 0.105);
    animGroup.add(signPlate);

    const signClampGeo = makeRoundedBox(0.056, 0.034, 0.068, 0.006, 1, 2.4);
    for (const [ci, dy] of [-0.09, 0.09].entries()) {
        const clampMesh = makeMesh(`sign_clamp_${ci + 1}`, signClampGeo, matIron);
        clampMesh.position.set(L.signX, L.signY + dy, 0.076);
        animGroup.add(clampMesh);
    }
    signClampGeo.dispose();

    mountSurfaceDecal('warning_sign_decal_front', signPlate, matSignFront, [L.signW * 0.92, L.signH * 0.90], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('warning_sign_decal_back', signPlate, matSignBack, [L.signW * 0.88, L.signH * 0.86], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('beacon_fx', beaconPivot, [0, 0.075, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}