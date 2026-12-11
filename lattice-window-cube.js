// Asset: lattice_window_cube | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular architectural cube with 4-sided recessed lattice windows, articulated front casements, and optional roof skylight.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid-locked 2.0m snap with continuous world-height AO.

export const meta = {
    id: 'lattice_window_cube',
    name: 'Lattice Window Cube',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_casement', 'tiling_wall', 'window_sill'],
    sceneTags: ['modular', 'cube', 'lattice', 'window', 'architecture', 'timber', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cozy_oak', options: ['cozy_oak', 'kyoto_cedar', 'slate_atelier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cubeHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.8, max: 2.4, step: 0.2 },
        latticePattern: { type: 'select', group: 'structure', default: 'diamond', options: ['diamond', 'grid', 'arched'] },
        hasRoofSkylight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cozy Oak Diamond Cube',
            values: { colorway: 'cozy_oak', accentColor: '', cubeHeight: 2.0, latticePattern: 'diamond', hasRoofSkylight: true, openAmount: 0.25, nightMode: false }
        },
        compact_min: {
            label: 'Compact Shoji Grid Cube',
            values: { colorway: 'cozy_oak', accentColor: '', cubeHeight: 1.8, latticePattern: 'grid', hasRoofSkylight: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Kyoto Arched Cube',
            values: { colorway: 'kyoto_cedar', accentColor: '', cubeHeight: 2.4, latticePattern: 'arched', hasRoofSkylight: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Night Cube',
            values: { colorway: 'kyoto_cedar', accentColor: '#FF9E2C', cubeHeight: 2.0, latticePattern: 'grid', hasRoofSkylight: true, openAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slate Atelier Open Cube',
            values: { colorway: 'slate_atelier', accentColor: '#7CE8FF', cubeHeight: 2.2, latticePattern: 'diamond', hasRoofSkylight: false, openAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['modular_stone_arch_cube', 'timber_balcony_wall', 'lantern_corner_pillar', 'tiled_roof_gable_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cozy_oak', 'kyoto_cedar', 'slate_atelier'], 'cozy_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cubeHeight = clamp(options.cubeHeight, 1.8, 2.4, 2.0);
    const latticePattern = pick(options.latticePattern, ['diamond', 'grid', 'arched'], 'diamond');
    const hasRoofSkylight = options.hasRoofSkylight !== undefined ? Boolean(options.hasRoofSkylight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cubeHeight, latticePattern, hasRoofSkylight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cozy_oak: { plaster: '#E6DBC6', stone: '#8E887E', wood: '#9C6B3F', darkWood: '#634124', brass: '#D4A24C', glass: '#9ED8F0', glow: '#FFBE55' },
        kyoto_cedar: { plaster: '#F0EAE0', stone: '#58606B', wood: '#6E4726', darkWood: '#3F2816', brass: '#C49548', glass: '#B5DFEB', glow: '#FF9E2C' },
        slate_atelier: { plaster: '#7A828E', stone: '#4E5560', wood: '#5A4332', darkWood: '#323842', brass: '#D4A24C', glass: '#8FD3F4', glow: '#7CE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cozy_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        cubeW: 2.0,
        cubeH: cubeHeight,
        cubeD: 2.0,
        dadoH: 0.34,
        corniceH: 0.18,
        pillarW: 0.24,
        bayW: 1.52,
        bayD: 0.24,
        bayBorder: 0.14,
        shaftH: cubeHeight - 0.52,
        winW: 1.24,
        winH: cubeHeight - 0.80,
        mullionThick: 0.032,
        casementThick: 0.044,
        skylightW: 1.06,
        skylightH: 0.26,
        rHinge: 0.016,
        rRing: 0.038
    });

    const matPlaster = makeMat('mat_cube_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.cubeH]
    });
    const matStone = makeMat('mat_cube_stone_trim', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.cubeH]
    });
    const matWood = makeMat('mat_cube_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', aoYRange: [0, L.cubeH]
    });
    const matDarkWood = makeMat('mat_cube_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood', aoYRange: [0, L.cubeH]
    });
    const matBrass = makeMat('mat_cube_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cube_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_cube_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cube_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cozy_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cube_plaster) matByName.mat_cube_plaster.color.set(p.plaster);
        if (matByName.mat_cube_stone_trim) matByName.mat_cube_stone_trim.color.set(p.stone);
        if (matByName.mat_cube_wood) matByName.mat_cube_wood.color.set(p.wood);
        if (matByName.mat_cube_dark_wood) matByName.mat_cube_dark_wood.color.set(p.darkWood);
        if (matByName.mat_cube_brass) matByName.mat_cube_brass.color.set(p.brass);
        if (matByName.mat_cube_glass) matByName.mat_cube_glass.color.set(p.glass);
        if (matByName.mat_cube_glow) {
            matByName.mat_cube_glow.color.set(g);
            setDayEmissive(matByName.mat_cube_glow, g, 0.14);
            setNightEmissive(matByName.mat_cube_glow, g, 1.35);
        }
    });

    const smooth = roleProfile.smoothness || 2.45;
    const shaftCenterY = L.dadoH + L.shaftH * 0.5;

    // 1. Base Dado & Upper Cornice (flat X mating faces locked strictly to 2.000m)
    const dadoBase = markNamedPart(makeMesh('cube_dado_base', makeRoundedBox(L.cubeW, L.dadoH, L.cubeD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoMolding = makeMesh('cube_dado_molding', makeRoundedBox(L.cubeW - 0.008, 0.044, L.cubeD + 0.032, 0.010, 1, smooth), matDarkWood);
    dadoMolding.position.set(0, L.dadoH - 0.014, 0);
    animGroup.add(dadoMolding);

    const corniceBase = markNamedPart(makeMesh('cube_cornice_base', makeRoundedBox(L.cubeW, L.corniceH, L.cubeD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    corniceBase.position.set(0, L.cubeH - L.corniceH * 0.5, 0);
    animGroup.add(corniceBase);

    const corniceTrim = makeMesh('cube_cornice_trim', makeRoundedBox(L.cubeW - 0.008, 0.052, L.cubeD + 0.044, 0.012, 1, smooth), matDarkWood);
    corniceTrim.position.set(0, L.cubeH - 0.026, 0);
    animGroup.add(corniceTrim);

    // Inner core chamber (inset behind all 4 recessed bays)
    const innerCore = makeMesh('cube_inner_core', makeRoundedBox(L.bayW - 0.02, L.shaftH, L.bayW - 0.02, 0.012, 1, smooth), matPlaster);
    innerCore.position.set(0, shaftCenterY, 0);
    animGroup.add(innerCore);

    // 2. Four Corner Timber-Stone Pilasters & Brass Collars
    const pillarGeo = makeRoundedBox(L.pillarW, L.shaftH, L.pillarW, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW - 0.008, 0.048, L.pillarW + 0.024, 0.008, 1, 2.6));
    const cornerCoords = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of cornerCoords) {
        const px = sx * (L.cubeW * 0.5 - L.pillarW * 0.5);
        const pz = sz * (L.cubeD * 0.5 - L.pillarW * 0.5);
        const pil = markNamedPart(makeMesh(`corner_pilaster_${tag}`, pillarGeo, matWood));
        pil.position.set(px, shaftCenterY, pz);
        animGroup.add(pil);

        const botCollar = makeMesh(`corner_collar_bot_${tag}`, collarGeo, matBrass);
        botCollar.position.set(px, L.dadoH + 0.036, pz);
        const topCollar = makeMesh(`corner_collar_top_${tag}`, collarGeo, matBrass);
        topCollar.position.set(px, L.cubeH - L.corniceH - 0.036, pz);
        animGroup.add(botCollar, topCollar);
    }
    pillarGeo.dispose();
    collarGeo.dispose();

    // Helper: Build 3D Lattice Muntins inside a local XY rectangle (no Z-fighting: crossing bars stepped by 0.008m)
    const addLatticeBars = (parent, prefix, w, h, zBase, barThick, pattern) => {
        const innerW = w - 0.04;
        const innerH = h - 0.04;
        if (pattern === 'diamond') {
            const diagLen = Math.hypot(innerW * 0.5, innerH * 0.5) * 1.02;
            const ang = Math.atan2(innerH, innerW);
            const barGeo = makeRoundedBox(diagLen, barThick, barThick * 0.75, 0.005, 1, 2.4);
            const shifts = [[-innerW * 0.24, 0], [innerW * 0.24, 0], [0, innerH * 0.24], [0, -innerH * 0.24]];
            for (let i = 0; i < shifts.length; i++) {
                const mA = makeMesh(`${prefix}_diag_a_${i}`, barGeo, matWood);
                mA.position.set(shifts[i][0] * 0.45, shifts[i][1] * 0.45, zBase);
                mA.rotation.z = ang;
                const mB = makeMesh(`${prefix}_diag_b_${i}`, barGeo, matWood);
                mB.position.set(shifts[i][0] * 0.45, shifts[i][1] * 0.45, zBase + 0.009);
                mB.rotation.z = -ang;
                parent.add(mA, mB);
            }
            barGeo.dispose();
            const centerHub = makeMesh(`${prefix}_diamond_hub`, bakeConvexEdgeHighlight(makeRoundedBox(barThick * 1.9, barThick * 1.9, barThick * 1.15, 0.006, 1, 2.5)), matBrass);
            centerHub.position.set(0, 0, zBase + 0.005);
            centerHub.rotation.z = Math.PI * 0.25;
            parent.add(centerHub);
        } else if (pattern === 'grid') {
            const vGeo = makeRoundedBox(barThick, innerH, barThick * 0.8, 0.005, 1, 2.4);
            const hGeo = makeRoundedBox(innerW, barThick, barThick * 0.8, 0.005, 1, 2.4);
            for (const [idx, fx] of [-0.26, 0.0, 0.26].entries()) {
                const vBar = makeMesh(`${prefix}_grid_v_${idx}`, vGeo, matWood);
                vBar.position.set(innerW * fx, 0, zBase);
                parent.add(vBar);
            }
            for (const [idx, fy] of [-0.26, 0.0, 0.26].entries()) {
                const hBar = makeMesh(`${prefix}_grid_h_${idx}`, hGeo, matWood);
                hBar.position.set(0, innerH * fy, zBase + 0.009);
                parent.add(hBar);
            }
            vGeo.dispose();
            hGeo.dispose();
        } else {
            // 'arched' pattern: gothic transom + vertical mullions + arched upper crown
            const vGeo = makeRoundedBox(barThick, innerH, barThick * 0.8, 0.005, 1, 2.4);
            for (const [idx, fx] of [-0.22, 0.22].entries()) {
                const vBar = makeMesh(`${prefix}_arch_v_${idx}`, vGeo, matWood);
                vBar.position.set(innerW * fx, 0, zBase);
                parent.add(vBar);
            }
            vGeo.dispose();
            const transom = makeMesh(`${prefix}_arch_transom`, makeRoundedBox(innerW, barThick * 1.2, barThick * 0.9, 0.006, 1, 2.5), matDarkWood);
            transom.position.set(0, innerH * 0.16, zBase + 0.009);
            parent.add(transom);

            const archR = innerW * 0.44;
            const archPts = [];
            for (let s = 0; s <= 10; s++) {
                const a = Math.PI * (s / 10);
                archPts.push([Math.cos(a) * archR, Math.sin(a) * (innerH * 0.28)]);
            }
            for (let s = 10; s >= 0; s--) {
                const a = Math.PI * (s / 10);
                archPts.push([Math.cos(a) * (archR - barThick * 1.25), Math.sin(a) * (innerH * 0.28 - barThick * 1.25)]);
            }
            const archGeo = makeBeveledExtrude(archPts, barThick * 0.85, 0.004, { axis: 'z', cornerRadius: 0.003 });
            const archMesh = makeMesh(`${prefix}_arch_crown`, archGeo, matBrass);
            archMesh.position.set(0, innerH * 0.16, zBase + 0.012);
            parent.add(archMesh);
            archGeo.dispose();
        }
    };

    // 3. Front Recessed Window Bay (+Z) + Hinged Double Lattice Casements
    const frontBay = markNamedPart(makeMesh('window_bay_front', makeRecessedPanel(L.bayW, L.shaftH, L.bayD, L.bayBorder, 0.20, 0.010, { upAxis: '+z' }), matPlaster));
    frontBay.position.set(0, shaftCenterY, L.cubeD * 0.5 - L.bayD * 0.5);
    frontBay.userData.aoOccluder = false;
    animGroup.add(frontBay);

    const frontGlow = markNamedPart(makeMesh('window_glow_front', makeRoundedBox(L.winW - 0.02, L.winH - 0.02, 0.018, 0.004, 1, 2.2), matGlow, false));
    frontGlow.position.set(0, shaftCenterY, 0.818);
    animGroup.add(frontGlow);

    const frontInnerGlass = makeMesh('window_glass_front_inner', makeRoundedBox(L.winW - 0.02, L.winH - 0.02, 0.010, 0.003, 1, 2.2), matGlass, false);
    frontInnerGlass.position.set(0, shaftCenterY, 0.838);
    animGroup.add(frontInnerGlass);

    const frontSill = markNamedPart(makeMesh('window_sill_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.06, 0.064, 0.16, 0.012, 1, smooth)), matStone));
    frontSill.position.set(0, L.dadoH + L.bayBorder - 0.024, L.cubeD * 0.5 + 0.045);
    animGroup.add(frontSill);

    const frontLintel = makeMesh('window_lintel_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.04, 0.072, 0.10, 0.012, 1, smooth)), matDarkWood);
    frontLintel.position.set(0, L.cubeH - L.corniceH - L.bayBorder + 0.036, L.cubeD * 0.5 + 0.022);
    animGroup.add(frontLintel);

    // Hinged Double Lattice Casement Leaves (door_l_pivot on -X viewer-left, door_r_pivot on +X viewer-right)
    const leafW = (L.winW - 0.04) * 0.5;
    const leafH = L.winH - 0.03;
    const frameBarW = 0.056;
    const openRad = openAmount * 1.48;

    const buildCasementLeaf = (side) => {
        const isLeft = side === 'l';
        const pivotX = isLeft ? -(L.winW * 0.5 - 0.015) : (L.winW * 0.5 - 0.015);
        const dirX = isLeft ? 1 : -1;
        const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
        const limitsY = isLeft ? [-95, 0] : [0, 95];
        const previewRotY = isLeft ? -openRad : openRad;

        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, shaftCenterY, L.cubeD * 0.5 - 0.04], {
            role: 'casement_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `casement_${side}_offset`, { rot: [0, previewRotY, 0] });
        const cx = dirX * (leafW * 0.5);

        const topRail = makeMesh(`casement_${side}_top_rail`, makeRoundedBox(leafW, frameBarW, L.casementThick, 0.008, 1, 2.5), matDarkWood);
        topRail.position.set(cx, leafH * 0.5 - frameBarW * 0.5, 0);
        const botRail = makeMesh(`casement_${side}_bot_rail`, makeRoundedBox(leafW, frameBarW, L.casementThick, 0.008, 1, 2.5), matDarkWood);
        botRail.position.set(cx, -leafH * 0.5 + frameBarW * 0.5, 0);
        const outerStile = makeMesh(`casement_${side}_stile_outer`, makeRoundedBox(frameBarW, leafH - frameBarW * 2, L.casementThick, 0.008, 1, 2.5), matDarkWood);
        outerStile.position.set(dirX * (frameBarW * 0.5), 0, 0);
        const innerStile = makeMesh(`casement_${side}_stile_inner`, makeRoundedBox(frameBarW, leafH - frameBarW * 2, L.casementThick, 0.008, 1, 2.5), matDarkWood);
        innerStile.position.set(dirX * (leafW - frameBarW * 0.5), 0, 0);
        off.add(topRail, botRail, outerStile, innerStile);

        const leafGlass = makeMesh(`casement_${side}_glass`, makeRoundedBox(leafW - frameBarW * 1.9, leafH - frameBarW * 1.9, 0.010, 0.003, 1, 2.2), matGlass, false);
        leafGlass.position.set(cx, 0, -0.006);
        off.add(leafGlass);

        const latticeAnchor = new THREE.Group();
        latticeAnchor.name = `casement_${side}_lattice_group`;
        latticeAnchor.position.set(cx, 0, 0.002);
        off.add(latticeAnchor);
        addLatticeBars(latticeAnchor, `casement_${side}`, leafW - frameBarW * 1.8, leafH - frameBarW * 1.8, 0.0, L.mullionThick * 0.85, latticePattern);

        // Brass barrel hinges & pull ring
        const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.072, 8);
        for (const [hi, hy] of [-leafH * 0.34, leafH * 0.34].entries()) {
            const hMesh = makeMesh(`casement_${side}_hinge_${hi}`, hingeGeo, matBrass);
            hMesh.position.set(dirX * 0.012, hy, L.casementThick * 0.5 + 0.006);
            off.add(hMesh);
        }
        hingeGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009, 6, 12);
        const handleRing = makeMesh(`casement_${side}_ring`, ringGeo, matBrass);
        handleRing.position.set(dirX * (leafW - frameBarW * 0.65), -0.04, L.casementThick * 0.5 + 0.014);
        off.add(handleRing);
        ringGeo.dispose();
    };
    buildCasementLeaf('l');
    buildCasementLeaf('r');

    // 4. Back Face (-Z) Fixed Recessed Lattice Window (full 360-degree diorama polish)
    const backBay = markNamedPart(makeMesh('window_bay_back', makeRecessedPanel(L.bayW, L.shaftH, L.bayD, L.bayBorder, 0.18, 0.010, { upAxis: '-z' }), matPlaster));
    backBay.position.set(0, shaftCenterY, -(L.cubeD * 0.5 - L.bayD * 0.5));
    backBay.userData.aoOccluder = false;
    animGroup.add(backBay);

    const backGlow = makeMesh('window_glow_back', makeRoundedBox(L.winW - 0.02, L.winH - 0.02, 0.018, 0.004, 1, 2.2), matGlow, false);
    backGlow.position.set(0, shaftCenterY, -0.834);
    const backGlass = makeMesh('window_glass_back', makeRoundedBox(L.winW - 0.02, L.winH - 0.02, 0.010, 0.003, 1, 2.2), matGlass, false);
    backGlass.position.set(0, shaftCenterY, -0.854);
    animGroup.add(backGlow, backGlass);

    const backLatticeGroup = new THREE.Group();
    backLatticeGroup.name = 'window_lattice_back_group';
    backLatticeGroup.position.set(0, shaftCenterY, -0.892);
    backLatticeGroup.rotation.y = Math.PI;
    animGroup.add(backLatticeGroup);
    addLatticeBars(backLatticeGroup, 'back_win', L.winW, L.winH, 0.0, L.mullionThick, latticePattern);

    const backSill = makeMesh('window_sill_back', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.06, 0.056, 0.12, 0.010, 1, smooth)), matStone);
    backSill.position.set(0, L.dadoH + L.bayBorder - 0.024, -(L.cubeD * 0.5 + 0.032));
    animGroup.add(backSill);

    // 5. Left (+X) & Right (-X) Recessed Lattice Windows (strictly flush at x = ±1.000m)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBay = markNamedPart(makeMesh(`window_bay_${tag}`, makeRecessedPanel(L.bayD, L.shaftH, L.bayW, L.bayBorder, 0.16, 0.010, { upAxis: sgn > 0 ? '+x' : '-x' }), matPlaster));
        sideBay.position.set(sgn * (L.cubeW * 0.5 - L.bayD * 0.5), shaftCenterY, 0);
        sideBay.userData.aoOccluder = false;
        animGroup.add(sideBay);

        const sideGlow = makeMesh(`window_glow_${tag}`, makeRoundedBox(0.018, L.winH - 0.02, L.winW - 0.02, 0.004, 1, 2.2), matGlow, false);
        sideGlow.position.set(sgn * 0.854, shaftCenterY, 0);
        const sideGlass = makeMesh(`window_glass_${tag}`, makeRoundedBox(0.010, L.winH - 0.02, L.winW - 0.02, 0.003, 1, 2.2), matGlass, false);
        sideGlass.position.set(sgn * 0.874, shaftCenterY, 0);
        animGroup.add(sideGlow, sideGlass);

        const sideLattice = new THREE.Group();
        sideLattice.name = `window_lattice_${tag}_group`;
        sideLattice.position.set(sgn * 0.906, shaftCenterY, 0);
        sideLattice.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(sideLattice);
        addLatticeBars(sideLattice, `side_${tag}`, L.winW, L.winH, 0.0, L.mullionThick, latticePattern);
    }

    // 6. Top Roof Deck & Optional Raised Skylight Lantern (top_down polish)
    const roofDeck = markNamedPart(makeMesh('cube_roof_deck', makeRecessedPanel(L.cubeW - 0.04, 0.09, L.cubeD - 0.04, 0.18, 0.05, 0.010, { upAxis: '+y' }), matStone));
    roofDeck.position.set(0, L.cubeH - 0.015, 0);
    animGroup.add(roofDeck);

    if (hasRoofSkylight) {
        const skyCurb = markNamedPart(makeMesh('roof_skylight_curb', makeRoundedBox(L.skylightW, 0.10, L.skylightW, 0.012, 1, smooth), matDarkWood));
        skyCurb.position.set(0, L.cubeH + 0.05, 0);
        animGroup.add(skyCurb);

        const skyGlow = makeMesh('roof_skylight_glow', makeRoundedBox(L.skylightW - 0.12, 0.024, L.skylightW - 0.12, 0.004, 1, 2.2), matGlow, false);
        skyGlow.position.set(0, L.cubeH + 0.105, 0);
        const skyGlass = makeMesh('roof_skylight_glass', makeRoundedBox(L.skylightW - 0.10, 0.016, L.skylightW - 0.10, 0.004, 1, 2.2), matGlass, false);
        skyGlass.position.set(0, L.cubeH + 0.128, 0);
        animGroup.add(skyGlow, skyGlass);

        // Stepped skylight cross-mullions (offset in Y by 0.009m)
        const skyBarX = makeMesh('roof_skylight_bar_x', makeRoundedBox(L.skylightW - 0.04, 0.028, 0.036, 0.006, 1, 2.4), matWood);
        skyBarX.position.set(0, L.cubeH + 0.146, 0);
        const skyBarZ = makeMesh('roof_skylight_bar_z', makeRoundedBox(0.036, 0.028, L.skylightW - 0.04, 0.006, 1, 2.4), matWood);
        skyBarZ.position.set(0, L.cubeH + 0.155, 0);
        animGroup.add(skyBarX, skyBarZ);

        // Pyramidal cap finial
        const capBase = makeMesh('roof_skylight_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.skylightW * 0.42, 0.072, L.skylightW * 0.42, 0.010, 1, 2.5, 0.62)), matBrass);
        capBase.position.set(0, L.cubeH + 0.195, 0);
        const finial = makeMesh('roof_skylight_finial', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.075, 0.10, 0.012, 1, 2.4, 0.45)), matBrass);
        finial.position.set(0, L.cubeH + 0.252, 0);
        animGroup.add(capBase, finial);
    } else {
        const roofHatch = markNamedPart(makeMesh('roof_hatch_frame', makeRoundedBox(0.92, 0.046, 0.92, 0.010, 1, smooth), matWood));
        roofHatch.position.set(0, L.cubeH + 0.018, 0);
        const hatchCrossA = makeMesh('roof_hatch_strap_a', makeRoundedBox(0.84, 0.016, 0.06, 0.004, 1, 2.4), matBrass);
        hatchCrossA.position.set(0, L.cubeH + 0.046, 0);
        const hatchCrossB = makeMesh('roof_hatch_strap_b', makeRoundedBox(0.06, 0.016, 0.84, 0.004, 1, 2.4), matBrass);
        hatchCrossB.position.set(0, L.cubeH + 0.056, 0);
        animGroup.add(roofHatch, hatchCrossA, hatchCrossB);
    }

    // 7. Front Dado Maker Plaque Decal
    mountSurfaceDecal('cube_front_plaque', dadoBase, matPlaque, [0.28, 0.14], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.02], conformToSurface: 'auto'
    });

    // 8. Standard Modular Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.dadoH + L.bayBorder + 0.01, L.cubeD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.cubeH + (hasRoofSkylight ? 0.29 : 0.065), 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_cube_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}