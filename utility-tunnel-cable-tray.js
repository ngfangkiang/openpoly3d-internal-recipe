// Asset: utility_tunnel_cable_tray | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.000m industrial tunnel cable tray bay with multi-tier ladder racks, seated cable bundles, and junction box.
// Strict 2.000m X-mating faces (flatAxes: ['x']), shared aoYRange, zero floating parts, and localized night emissives.

export const meta = {
    id: 'utility_tunnel_cable_tray',
    name: 'Utility Tunnel Cable Tray',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'cable_routing', 'industrial_utility', 'hazard_signage'],
    sceneTags: ['industrial', 'tunnel', 'utility', 'cable', 'tray', 'modular', 'warehouse', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_amber', 'metro_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trayHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasJunctionBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized 3-Tier Bay', values: { colorway: 'galvanized_steel', accentColor: '', trayHeight: 2.2, tierCount: 3, hasJunctionBox: true, nightMode: false } },
        compact_min: { label: 'Low 2-Tier Bare Span', values: { colorway: 'galvanized_steel', accentColor: '', trayHeight: 1.8, tierCount: 2, hasJunctionBox: false, nightMode: false } },
        grand_max: { label: 'Tall Hazard 3-Tier', values: { colorway: 'hazard_amber', accentColor: '', trayHeight: 2.6, tierCount: 3, hasJunctionBox: true, nightMode: false } },
        night_or_state: { label: 'Night Metro Telemetry', values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', trayHeight: 2.4, tierCount: 3, hasJunctionBox: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard 2-Tier Junction', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', trayHeight: 2.0, tierCount: 2, hasJunctionBox: true, nightMode: false } }
    },
    relatedAssets: ['tunnel_ventilation_duct', 'industrial_breaker_panel', 'modular_catwalk_grating', 'utility_pipe_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_amber', 'metro_cobalt'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trayHeight = clamp(options.trayHeight, 1.8, 2.6, 2.2);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasJunctionBox = options.hasJunctionBox !== undefined ? Boolean(options.hasJunctionBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trayHeight, tierCount, hasJunctionBox, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            steel: '#9AA5B2', iron: '#3A414A', concrete: '#727982',
            rubber: '#2A2F36', jacketA: '#D48C28', jacketB: '#2E6DA8',
            brass: '#CFA049', emissive: '#FF9E2C', decalBg: '#232830', decalStripe: '#E8A825'
        },
        hazard_amber: {
            steel: '#C98A2B', iron: '#343A42', concrete: '#6A7078',
            rubber: '#262B31', jacketA: '#C93B4B', jacketB: '#3B7A57',
            brass: '#D8AD54', emissive: '#FF9E2C', decalBg: '#20242A', decalStripe: '#F0B429'
        },
        metro_cobalt: {
            steel: '#5A7696', iron: '#2F3640', concrete: '#6E7580',
            rubber: '#252A32', jacketA: '#2F80ED', jacketB: '#D97724',
            brass: '#C49A4B', emissive: '#00E5FF', decalBg: '#1D2430', decalStripe: '#00C2E0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        spanW: 2.0,
        trayH: trayHeight,
        tierCount,
        hasJunctionBox,
        plinthH: 0.16,
        plinthD: 0.54,
        stanchionX: 0.76,
        stanchionZ: -0.14,
        stanchionW: 0.095,
        stanchionD: 0.11,
        headerH: 0.11,
        headerD: 0.14,
        armW: 0.054,
        armH: 0.062,
        armD: 0.44,
        railH: 0.072,
        railD: 0.030,
        railFrontZ: 0.24,
        railRearZ: -0.04,
        rungW: 0.032,
        rungH: 0.024,
        jboxX: 0.42,
        jboxZ: -0.14,
        jboxW: 0.34,
        jboxH: 0.42,
        jboxD: 0.18
    });

    const rough = roleProfile.roughnessLadder || { primary: 0.30, trim: 0.36, fabricOrWood: 0.64, metal: 0.28, glass: 0.14 };

    const matConcrete = makeMat('mat_tunnel_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.trayH], weathering: 'subtle'
    });
    const matSteel = makeMat('mat_tray_steel', 'primary_surface', {
        color: pal.steel, roughness: clamp(rough.primary, 0.26, 0.36, 0.30), metalness: 0.54, hdrMetalness: 0.86,
        aoYRange: [0, L.trayH], microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_tray_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.35, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.trayH]
    });
    const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_cable_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.66, metalness: 0.04, microKind: 'rubber'
    });
    const matJacketA = makeMat('mat_cable_jacket_a', 'cloth_accent', {
        color: pal.jacketA, roughness: 0.44, metalness: 0.06
    });
    const matJacketB = makeMat('mat_cable_jacket_b', 'cloth_accent', {
        color: pal.jacketB, roughness: 0.46, metalness: 0.06
    });
    const matEmissive = makeMat('mat_status_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('decal_tray_hazard', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.decalStripe;
        ctx.fillRect(0, 0, w, 24);
        ctx.fillStyle = '#181C22';
        for (let sx = -24; sx < w + 24; sx += 32) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 16, 0);
            ctx.lineTo(sx + 6, 24);
            ctx.lineTo(sx - 10, 24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.decalStripe;
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 30, w - 12, h - 36);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-440V // BAY 04', w * 0.5, 66, w - 28);
        ctx.fillStyle = pal.decalStripe;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('UTILITY CABLE TRAY', w * 0.5, 100, w - 28);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06 });

    const jboxDecalMat = makeCanvasDecal('decal_jbox_status', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalStripe;
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.decalStripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 24);
        ctx.lineTo(w * 0.5 + 34, 82);
        ctx.lineTo(w * 0.5 - 34, 82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#161A20';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, 62, 30);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, 108, w - 32);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_tunnel_concrete) matByName.mat_tunnel_concrete.color.set(p.concrete);
        if (matByName.mat_tray_steel) matByName.mat_tray_steel.color.set(p.steel);
        if (matByName.mat_tray_iron) matByName.mat_tray_iron.color.set(p.iron);
        if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
        if (matByName.mat_cable_rubber) matByName.mat_cable_rubber.color.set(p.rubber);
        if (matByName.mat_cable_jacket_a) matByName.mat_cable_jacket_a.color.set(p.jacketA);
        if (matByName.mat_cable_jacket_b) matByName.mat_cable_jacket_b.color.set(p.jacketB);
        if (matByName.mat_status_emissive) {
            matByName.mat_status_emissive.color.set(g);
            setDayEmissive(matByName.mat_status_emissive, g, 0.28);
            setNightEmissive(matByName.mat_status_emissive, g, 1.55);
        }
    });

    const plinthMesh = markNamedPart(makeMesh(
        'tunnel_plinth',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    mountSurfaceDecal('decal_plinth_hazard', plinthMesh, hazardDecalMat, [0.46, 0.11], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.36, 0]
    });

    const stanchionH = L.trayH - L.plinthH - L.headerH + 0.04;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, stanchionH, L.stanchionD, 0.010, 1, 2.6));
    const baseplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.042, 0.34, 0.008, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    const flangeRibGeo = makeRoundedBox(L.stanchionW + 0.018, 0.048, L.stanchionD + 0.018, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stanchionX;

        const plate = markNamedPart(makeMesh(`stanchion_baseplate_${tag}`, baseplateGeo, matIron));
        plate.position.set(sx, L.plinthH + 0.009, L.stanchionZ + 0.05);
        animGroup.add(plate);

        for (const [bi, bx, bz] of [[1, -0.072, -0.12], [2, 0.072, -0.12], [3, -0.072, 0.12], [4, 0.072, 0.12]]) {
            const bolt = makeMesh(`base_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(sx + bx, L.plinthH + 0.036, L.stanchionZ + 0.05 + bz);
            animGroup.add(bolt);
        }

        const stanchion = markNamedPart(makeMesh(`stanchion_${tag}`, stanchionGeo, matIron));
        stanchion.position.set(sx, L.plinthH + stanchionH * 0.5 - 0.01, L.stanchionZ);
        animGroup.add(stanchion);

        const collarBot = makeMesh(`stanchion_collar_${tag}`, flangeRibGeo, matSteel);
        collarBot.position.set(sx, L.plinthH + 0.09, L.stanchionZ);
        animGroup.add(collarBot);

        makeStrutBetween(
            `rear_foot_gusset_${tag}`,
            [sx, L.plinthH + 0.02, L.stanchionZ + 0.17],
            [sx, L.plinthH + 0.28, L.stanchionZ + 0.03],
            0.018, matSteel, { embed: 0.016, radialSeg: 6, parent: animGroup }
        );
    }
    stanchionGeo.dispose();
    baseplateGeo.dispose();
    boltGeo.dispose();
    flangeRibGeo.dispose();

    const headerBeam = markNamedPart(makeMesh(
        'top_header_beam',
        makeRoundedBox(L.spanW, L.headerH, L.headerD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSteel
    ));
    headerBeam.position.set(0, L.trayH - L.headerH * 0.5, L.stanchionZ);
    animGroup.add(headerBeam);

    const headerEndPlateGeo = makeRoundedBox(0.06, L.headerH + 0.022, L.headerD + 0.020, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`header_splice_${tag}`, headerEndPlateGeo, matIron);
        cap.position.set(sgn * 0.91, L.trayH - L.headerH * 0.5, L.stanchionZ);
        animGroup.add(cap);
    }
    headerEndPlateGeo.dispose();

    const braceBotY = L.plinthH + 0.24;
    const braceTopY = L.trayH - L.headerH - 0.14;
    makeStrutBetween(
        'rear_x_brace_a',
        [-L.stanchionX, braceBotY, L.stanchionZ - 0.038],
        [L.stanchionX, braceTopY, L.stanchionZ - 0.038],
        0.015, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'rear_x_brace_b',
        [L.stanchionX, braceBotY, L.stanchionZ - 0.056],
        [-L.stanchionX, braceTopY, L.stanchionZ - 0.056],
        0.015, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
    );

    const tierBotY = L.plinthH + 0.58;
    const tierTopY = L.trayH - L.headerH - 0.28;
    const tierYs = [];
    for (let ti = 0; ti < L.tierCount; ti++) {
        const frac = L.tierCount === 1 ? 0.5 : ti / (L.tierCount - 1);
        tierYs.push(tierBotY + frac * (tierTopY - tierBotY));
    }

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armD, 0.008, 1, 2.5));
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.007, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const rungGeo = makeRoundedBox(L.rungW, L.rungH, L.railFrontZ - L.railRearZ, 0.004, 1, 2.4);
    const clampGeo = makeRoundedBox(0.044, 0.028, 0.072, 0.005, 1, 2.4);
    const railSpliceGeo = makeRoundedBox(0.08, L.railH + 0.014, L.railD + 0.014, 0.006, 1, 2.4);

    const rungXs = [-0.82, -0.50, -0.17, 0.17, 0.50, 0.82];
    const rungCenterZ = (L.railFrontZ + L.railRearZ) * 0.5;
    const rCableSeg = lodSeg(8, 6);

    for (let ti = 0; ti < tierYs.length; ti++) {
        const ty = tierYs[ti];
        const tNum = ti + 1;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.stanchionX;
            const arm = markNamedPart(makeMesh(`cantilever_arm_t${tNum}_${tag}`, armGeo, matIron));
            arm.position.set(sx, ty - L.armH * 0.5, L.stanchionZ + L.armD * 0.5 - 0.03);
            animGroup.add(arm);

            makeStrutBetween(
                `cantilever_brace_t${tNum}_${tag}`,
                [sx, ty - 0.24, L.stanchionZ + 0.02],
                [sx, ty - L.armH + 0.008, L.railFrontZ - 0.04],
                0.014, matSteel, { embed: 0.018, radialSeg: 6, parent: animGroup }
            );
        }

        const railY = ty + L.railH * 0.5 - 0.010;
        const railFront = markNamedPart(makeMesh(`tray_rail_front_t${tNum}`, railGeo, matSteel));
        railFront.position.set(0, railY, L.railFrontZ);
        animGroup.add(railFront);

        const railRear = markNamedPart(makeMesh(`tray_rail_rear_t${tNum}`, railGeo, matSteel));
        railRear.position.set(0, railY, L.railRearZ);
        animGroup.add(railRear);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const spliceF = makeMesh(`rail_splice_t${tNum}_${tag}`, railSpliceGeo, matIron);
            spliceF.position.set(sgn * 0.92, railY, L.railFrontZ);
            animGroup.add(spliceF);
        }

        const rungY = ty + L.rungH * 0.5 - 0.004;
        const rungTopY = rungY + L.rungH * 0.5;
        for (let ri = 0; ri < rungXs.length; ri++) {
            const rung = makeMesh(`tray_rung_t${tNum}_${ri + 1}`, rungGeo, matIron);
            rung.position.set(rungXs[ri], rungY, rungCenterZ);
            animGroup.add(rung);
        }

        if (ti === 0) {
            const rHv = 0.030;
            for (const [ci, cz, sag] of [[1, 0.04, 0.006], [2, 0.14, 0.008]]) {
                const cy = rungTopY + rHv - 0.008;
                const pts = [
                    [-1.0, cy, cz], [-0.5, cy - sag, cz + 0.004], [0.0, cy, cz - 0.003],
                    [0.5, cy - sag, cz + 0.004], [1.0, cy, cz]
                ];
                const cGeo = makeTaperedTube(pts, rHv, 16, rCableSeg, { capEnds: true });
                const cable = markNamedPart(makeMesh(`cable_hv_t1_${ci}`, cGeo, matRubber));
                animGroup.add(cable);
                cGeo.dispose();
            }
        } else if (ti === 1) {
            const cableDefs = [
                { id: 'a', z: 0.02, r: 0.022, mat: matJacketA, sag: 0.006 },
                { id: 'b', z: 0.10, r: 0.024, mat: matRubber, sag: 0.004 },
                { id: 'c', z: 0.18, r: 0.020, mat: matJacketB, sag: 0.007 }
            ];
            for (const cd of cableDefs) {
                const cy = rungTopY + cd.r - 0.008;
                const pts = [
                    [-1.0, cy, cd.z], [-0.45, cy - cd.sag, cd.z], [0.0, cy + 0.002, cd.z],
                    [0.45, cy - cd.sag, cd.z], [1.0, cy, cd.z]
                ];
                const cGeo = makeTaperedTube(pts, cd.r, 16, rCableSeg, { capEnds: true });
                const cable = markNamedPart(makeMesh(`cable_ctrl_t2_${cd.id}`, cGeo, cd.mat));
                animGroup.add(cable);
                cGeo.dispose();
            }
        } else {
            const rCond = 0.025;
            const cyCond = rungTopY + rCond - 0.008;
            const condGeo = makeTaperedTube([[-1.0, cyCond, 0.03], [1.0, cyCond, 0.03]], rCond, 10, rCableSeg, { capEnds: true });
            const condMesh = markNamedPart(makeMesh('conduit_pipe_t3', condGeo, matSteel));
            animGroup.add(condMesh);
            condGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(rCond + 0.009, rCond + 0.009, 0.055, rCableSeg);
            collarGeo.rotateZ(Math.PI * 0.5);
            for (const [ci, cx] of [[1, -0.58], [2, 0.58]]) {
                const col = makeMesh(`conduit_collar_${ci}`, collarGeo, matBrass);
                col.position.set(cx, cyCond, 0.03);
                animGroup.add(col);
            }
            collarGeo.dispose();

            const rFib = 0.018;
            const cyFib = rungTopY + rFib - 0.007;
            const fibGeo = makeTaperedTube(
                [[-1.0, cyFib, 0.13], [-0.4, cyFib - 0.005, 0.14], [0.4, cyFib - 0.005, 0.12], [1.0, cyFib, 0.13]],
                rFib, 14, rCableSeg, { capEnds: true }
            );
            const fibMesh = markNamedPart(makeMesh('cable_fiber_t3', fibGeo, matJacketB));
            animGroup.add(fibMesh);
            fibGeo.dispose();

            const stripGeo = makeRoundedBox(1.76, 0.012, 0.014, 0.003, 1, 2.2);
            const stripMesh = makeMesh('fiber_status_strip', stripGeo, matEmissive, false);
            stripMesh.position.set(0, railY + 0.006, L.railFrontZ + L.railD * 0.5 + 0.003);
            animGroup.add(stripMesh);
            stripGeo.dispose();
        }

        for (const [ci, cx] of [[1, -0.50], [2, 0.50]]) {
            const cl = makeMesh(`cable_clamp_t${tNum}_${ci}`, clampGeo, matBrass);
            cl.position.set(cx, rungTopY + 0.034, rungCenterZ);
            animGroup.add(cl);
        }
    }
    armGeo.dispose();
    railGeo.dispose();
    rungGeo.dispose();
    clampGeo.dispose();
    railSpliceGeo.dispose();

    if (L.hasJunctionBox) {
        const jbY = L.plinthH + 0.36;
        const jbBody = markNamedPart(makeMesh(
            'junction_box_housing',
            makeRecessedPanel(L.jboxW, L.jboxH, L.jboxD, 0.032, 0.026, 0.010, { face: '+z' }),
            matIron
        ));
        jbBody.position.set(L.jboxX, jbY, L.jboxZ + 0.06);
        animGroup.add(jbBody);

        const jbDoor = makeMesh(
            'junction_box_cover',
            bakeConvexEdgeHighlight(makeRoundedBox(L.jboxW - 0.074, L.jboxH - 0.074, 0.022, 0.006, 1, 2.5)),
            matSteel
        );
        jbDoor.position.set(L.jboxX, jbY, L.jboxZ + 0.06 + L.jboxD * 0.5 - 0.012);
        animGroup.add(jbDoor);

        mountSurfaceDecal('decal_jbox_warning', jbDoor, jboxDecalMat, [0.22, 0.11], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.03]
        });

        const jbBracket = makeMesh(
            'junction_box_mount',
            makeRoundedBox(0.28, 0.064, 0.064, 0.008, 1, 2.5),
            matIron
        );
        jbBracket.position.set(L.jboxX + L.jboxW * 0.5 + 0.08, jbY, L.jboxZ);
        animGroup.add(jbBracket);

        const dropPtsA = [
            [L.jboxX - 0.08, jbY + L.jboxH * 0.5 - 0.02, L.jboxZ + 0.06],
            [L.jboxX - 0.08, tierYs[0] - 0.08, L.jboxZ + 0.06],
            [L.jboxX - 0.08, tierYs[0] + 0.02, 0.04]
        ];
        const dropGeoA = makeTaperedTube(dropPtsA, 0.018, 12, rCableSeg, { capEnds: true });
        animGroup.add(makeMesh('junction_drop_conduit_a', dropGeoA, matSteel));
        dropGeoA.dispose();

        const targetTierY = tierYs[Math.min(1, tierYs.length - 1)];
        const dropPtsB = [
            [L.jboxX + 0.08, jbY + L.jboxH * 0.5 - 0.02, L.jboxZ + 0.06],
            [L.jboxX + 0.08, targetTierY - 0.12, L.jboxZ + 0.04],
            [L.jboxX + 0.08, targetTierY + 0.02, 0.08]
        ];
        const dropGeoB = makeTaperedTube(dropPtsB, 0.016, 14, rCableSeg, { capEnds: true });
        animGroup.add(makeMesh('junction_drop_conduit_b', dropGeoB, matBrass));
        dropGeoB.dispose();

        const beaconBaseY = jbY + L.jboxH * 0.5;
        const beaconBase = makeMesh('beacon_base', new THREE.CylinderGeometry(0.038, 0.044, 0.032, 10), matIron);
        beaconBase.position.set(L.jboxX, beaconBaseY + 0.008, L.jboxZ + 0.06);
        animGroup.add(beaconBase);

        const domeGeo = makeLatheProfile([
            [0, 0], [0.030, 0], [0.031, 0.032], [0.024, 0.056], [0.012, 0.068], [0, 0.072]
        ], lodSeg(12, 8));
        const beaconDome = markNamedPart(makeMesh('beacon_dome', domeGeo, matEmissive, false));
        beaconDome.position.set(L.jboxX, beaconBaseY + 0.020, L.jboxZ + 0.06);
        animGroup.add(beaconDome);
        domeGeo.dispose();

        const cageRing = new THREE.TorusGeometry(0.036, 0.005, 6, 12);
        cageRing.rotateX(Math.PI * 0.5);
        const beaconGuard = makeMesh('beacon_cage_ring', cageRing, matIron);
        beaconGuard.position.set(L.jboxX, beaconBaseY + 0.058, L.jboxZ + 0.06);
        animGroup.add(beaconGuard);
        cageRing.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.trayH, L.stanchionZ], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_cable_tray_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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