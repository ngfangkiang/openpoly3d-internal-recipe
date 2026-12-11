// Asset: modular_bunker_concrete_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2m reinforced concrete bunker wall with recessed firing embrasure, twin hinged blast shutters,
// configurable parapet trims, industrial bulkhead fixtures, and full 4-view interior/exterior detailing.

export const meta = {
    id: 'modular_bunker_concrete_wall',
    name: 'Modular Bunker Concrete Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_blast_shutter', 'tiling_wall', 'fortification_cover'],
    sceneTags: ['bunker', 'concrete', 'wall', 'modular', 'fortification', 'industrial', 'military', 'shutter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_concrete', options: ['fortress_concrete', 'desert_bunker', 'arctic_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'castellated_merlons', options: ['flat_parapet', 'castellated_merlons', 'razor_barricade'] },
        hasBlastFixtures: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Fortress Bunker Wall',
            values: { colorway: 'fortress_concrete', accentColor: '', wallHeight: 3.0, topTrimStyle: 'castellated_merlons', hasBlastFixtures: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bunker Wall',
            values: { colorway: 'fortress_concrete', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_parapet', hasBlastFixtures: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Barricaded Open Wall',
            values: { colorway: 'desert_bunker', accentColor: '', wallHeight: 3.4, topTrimStyle: 'razor_barricade', hasBlastFixtures: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Alert Night Bunker',
            values: { colorway: 'fortress_concrete', accentColor: '#FF6B2C', wallHeight: 3.0, topTrimStyle: 'flat_parapet', hasBlastFixtures: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arctic Merlon Outpost',
            values: { colorway: 'arctic_outpost', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'castellated_merlons', hasBlastFixtures: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_bunker_blast_door',
        'modular_bunker_corner_bastion',
        'modular_bunker_vent_wall',
        'modular_bunker_floor_slab'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_concrete', 'desert_bunker', 'arctic_outpost'], 'fortress_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_parapet', 'castellated_merlons', 'razor_barricade'], 'castellated_merlons');
    const hasBlastFixtures = options.hasBlastFixtures !== undefined ? Boolean(options.hasBlastFixtures) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBlastFixtures, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        fortress_concrete: {
            concrete: '#7C838B',
            concreteTrim: '#5B626B',
            armorSteel: '#47505A',
            darkIron: '#2F353D',
            hazard: '#D89B2B',
            lamp: '#FF9E2C'
        },
        desert_bunker: {
            concrete: '#B8A58B',
            concreteTrim: '#8E7D67',
            armorSteel: '#59554C',
            darkIron: '#383631',
            hazard: '#D67B28',
            lamp: '#FF9E2C'
        },
        arctic_outpost: {
            concrete: '#BCC7D1',
            concreteTrim: '#8795A3',
            armorSteel: '#43505E',
            darkIron: '#2B333D',
            hazard: '#D95338',
            lamp: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.54,
        dadoD: 0.46,
        corniceH: 0.24,
        corniceD: 0.46,
        portW: 1.08,
        portH: 0.56,
        portBotY: 1.32,
        portTopY: 1.88,
        portCenterY: 1.60,
        shutterThick: 0.044,
        smooth: roleProfile.smoothness || 2.5
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matConcreteTrim = makeMat('mat_bunker_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matArmorSteel = makeMat('mat_bunker_armor_steel', 'metal_hardware', {
        color: pal.armorSteel,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_bunker_dark_iron', 'metal_hardware', {
        color: pal.darkIron,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.08
    });
    const matLampGlass = makeMat('mat_bunker_lamp_glass', 'glass_clear', {
        color: '#CFE8F5',
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLampCore = makeMat('mat_bunker_lamp_core', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_bunker_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 32, 38, 0.86)';
        ctx.fillRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = pal.hazard;
        const stripeH = 30;
        ctx.fillRect(18, 22, w - 36, stripeH);
        ctx.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 22);
            ctx.lineTo(sx + 22, 22);
            ctx.lineTo(sx + 6, 22 + stripeH);
            ctx.lineTo(sx - 16, 22 + stripeH);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#E6ECF2';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 58, w - 48, h - 86);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.54, w - 80);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ARMORED BULKHEAD', w * 0.5, h * 0.78, w - 80);
    }, {
        width: 512,
        height: 256,
        roughness: 0.72,
        metalness: 0.04,
        alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_concrete;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_concrete_trim) matByName.mat_bunker_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_bunker_armor_steel) matByName.mat_bunker_armor_steel.color.set(p.armorSteel);
        if (matByName.mat_bunker_dark_iron) matByName.mat_bunker_dark_iron.color.set(p.darkIron);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_lamp_core) {
            matByName.mat_bunker_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_bunker_lamp_core, lHex, 0.28);
            setNightEmissive(matByName.mat_bunker_lamp_core, lHex, 1.65);
        }
    });

    // 1. Primary 3-Tier Concrete Structure (strictly 2.000m flush mating via flatAxes: ['x'])
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('bunker_dado_base', dadoGeo, matConcreteTrim));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const lowerWallH = L.portBotY - L.dadoH;
    const lowerWallGeo = makeRoundedBox(L.wallW, lowerWallH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const lowerWallMesh = markNamedPart(makeMesh('bunker_lower_wall', lowerWallGeo, matConcrete));
    lowerWallMesh.position.set(0, L.dadoH + lowerWallH * 0.5, 0);
    animGroup.add(lowerWallMesh);
    lowerWallGeo.dispose();

    const sidePierW = (L.wallW - L.portW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.portH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`bunker_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.portCenterY, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const upperWallH = L.wallH - L.corniceH - L.portTopY;
    const upperWallGeo = makeRoundedBox(L.wallW, upperWallH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const upperWallMesh = markNamedPart(makeMesh('bunker_upper_wall', upperWallGeo, matConcrete));
    upperWallMesh.position.set(0, L.portTopY + upperWallH * 0.5, 0);
    animGroup.add(upperWallMesh);
    upperWallGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('bunker_cornice_cap', corniceGeo, matConcreteTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    // 2. Vertical Buttress Pilasters & Formwork Relief (strictly inboard |x| <= 0.92m)
    const buttressH = L.wallH - L.corniceH - L.dadoH;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, buttressH, 0.068, 0.012, 2, L.smooth));
    const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.07, 0.082, 0.010, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`bunker_buttress_${tag}`, buttressGeo, matConcreteTrim));
        buttress.position.set(sgn * 0.82, L.dadoH + buttressH * 0.5, L.wallD * 0.5 + 0.022);
        animGroup.add(buttress);

        const capTop = makeMesh(`bunker_buttress_cap_${tag}`, buttressCapGeo, matArmorSteel);
        capTop.position.set(sgn * 0.82, L.wallH - L.corniceH - 0.045, L.wallD * 0.5 + 0.026);
        animGroup.add(capTop);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // Deterministic anti-tiling formwork relief slabs (4-8mm proud, inboard of |x| <= 0.85m)
    const patchSpecs = [
        [-0.64, L.dadoH + 0.34, L.wallD * 0.5 + 0.004, 0.24, 0.16],
        [0.62, L.portTopY + Math.min(0.24, upperWallH * 0.5), L.wallD * 0.5 + 0.004, 0.26, 0.14],
        [-0.58, L.portTopY + Math.min(0.26, upperWallH * 0.55), -L.wallD * 0.5 - 0.004, 0.28, 0.15],
        [0.54, L.dadoH + 0.42, -L.wallD * 0.5 - 0.004, 0.24, 0.18]
    ];
    for (let i = 0; i < patchSpecs.length; i++) {
        const [px, py, pz, pw, ph] = patchSpecs[i];
        const jx = (rand() - 0.5) * 0.03;
        const pGeo = makeRoundedBox(pw, ph, 0.012, 0.004, 1, 2.4);
        const patch = makeMesh(`wall_formwork_patch_${i + 1}`, pGeo, matConcreteTrim);
        patch.position.set(px + jx, py, pz);
        animGroup.add(patch);
        pGeo.dispose();
    }

    // Exterior concrete formwork tie-rod bolts
    const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.020, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-0.62, L.dadoH + 0.22], [0.62, L.dadoH + 0.22],
        [-0.62, L.dadoH + 0.58], [0.62, L.dadoH + 0.58],
        [-0.44, L.portTopY + Math.min(0.22, upperWallH * 0.48)],
        [0.44, L.portTopY + Math.min(0.22, upperWallH * 0.48)]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`wall_tie_bolt_${i + 1}`, boltGeo, matDarkIron);
        bolt.position.set(boltCoords[i][0], boltCoords[i][1], L.wallD * 0.5 + 0.004);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Dado drainage scupper plates
    const scupperGeo = makeRoundedBox(0.24, 0.14, 0.026, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const scupper = makeMesh(`dado_drain_plate_${tag}`, scupperGeo, matDarkIron);
        scupper.position.set(sgn * 0.62, 0.22, L.dadoD * 0.5 + 0.005);
        animGroup.add(scupper);
    }
    scupperGeo.dispose();

    // 3. Recessed Firing Embrasure (0.24m deep alcove -> passes BLIND_SEALED_DOOR)
    const embrasureGeo = makeRecessedPanel(L.portW - 0.008, L.portH - 0.008, L.wallD, 0.06, 0.24, 0.010);
    const embrasureMesh = markNamedPart(makeMesh('bunker_embrasure_recess', embrasureGeo, matArmorSteel));
    embrasureMesh.position.set(0, L.portCenterY, 0);
    embrasureMesh.userData.aoOccluder = false;
    animGroup.add(embrasureMesh);
    embrasureGeo.dispose();

    // Armored steel firing-port bezel surround + inner gun-rest sill
    const bezelTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.08, 0.055, 0.044, 0.008, 1, 2.6));
    const bezelTop = makeMesh('embrasure_bezel_top', bezelTopBotGeo, matDarkIron);
    bezelTop.position.set(0, L.portTopY + 0.015, L.wallD * 0.5 + 0.014);
    const bezelBot = makeMesh('embrasure_bezel_bot', bezelTopBotGeo, matDarkIron);
    bezelBot.position.set(0, L.portBotY - 0.015, L.wallD * 0.5 + 0.014);
    animGroup.add(bezelTop, bezelBot);
    bezelTopBotGeo.dispose();

    const bezelSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, L.portH - 0.02, 0.044, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bSide = makeMesh(`embrasure_bezel_${tag}`, bezelSideGeo, matDarkIron);
        bSide.position.set(sgn * (L.portW * 0.5 + 0.015), L.portCenterY, L.wallD * 0.5 + 0.014);
        animGroup.add(bSide);
    }
    bezelSideGeo.dispose();

    const innerSillGeo = makeRoundedBox(L.portW - 0.14, 0.042, 0.18, 0.006, 1, 2.4);
    const innerSill = makeMesh('embrasure_gun_sill', innerSillGeo, matDarkIron);
    innerSill.position.set(0, L.portBotY + 0.072, 0.04);
    animGroup.add(innerSill);
    innerSillGeo.dispose();

    const innerDivGeo = makeRoundedBox(0.036, L.portH - 0.14, 0.046, 0.005, 1, 2.4);
    const innerDiv = makeMesh('embrasure_center_mullion', innerDivGeo, matDarkIron);
    innerDiv.position.set(0, L.portCenterY, -0.02);
    animGroup.add(innerDiv);
    innerDivGeo.dispose();

    // 4. Twin Articulated Armored Blast Shutters (door_l_pivot & door_r_pivot, zeroed rest pose)
    const leafW = (L.portW - 0.09) * 0.5;
    const leafH = L.portH - 0.06;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.shutterThick, 0.009, 2, 2.5));
    const ribGeo = makeRoundedBox(leafW - 0.06, 0.048, 0.022, 0.006, 1, 2.5);
    const handleGeo = makeRoundedBox(0.028, 0.11, 0.036, 0.006, 1, 2.4);
    const hingeGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.068, 8);

    const shutterConfigs = [
        {
            tag: 'l',
            pivotName: 'door_l_pivot',
            pivotX: -L.portW * 0.5 + 0.04,
            leafDir: 1,
            limitsDeg: { y: [-105, 0] },
            rotY: -openAmount * 1.65
        },
        {
            tag: 'r',
            pivotName: 'door_r_pivot',
            pivotX: L.portW * 0.5 - 0.04,
            leafDir: -1,
            limitsDeg: { y: [0, 105] },
            rotY: openAmount * 1.65
        }
    ];

    for (const cfg of shutterConfigs) {
        const pivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.pivotX, L.portCenterY, L.wallD * 0.5 + 0.026], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: cfg.limitsDeg,
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `shutter_${cfg.tag}_offset`, { rot: [0, cfg.rotY, 0] });

        const leaf = markNamedPart(makeMesh(`shutter_leaf_${cfg.tag}`, leafGeo, matArmorSteel));
        leaf.position.set(cfg.leafDir * (leafW * 0.5 + 0.002), 0, L.shutterThick * 0.5);
        off.add(leaf);

        for (const [ri, ry] of [[1, -0.14], [2, 0.14]]) {
            const rib = makeMesh(`shutter_rib_${cfg.tag}_${ri}`, ribGeo, matDarkIron);
            rib.position.set(cfg.leafDir * (leafW * 0.5 + 0.002), ry, L.shutterThick + 0.008);
            off.add(rib);

            const hinge = makeMesh(`shutter_hinge_${cfg.tag}_${ri}`, hingeGeo, matDarkIron);
            hinge.position.set(0, ry, 0.004);
            off.add(hinge);
        }

        const handle = makeMesh(`shutter_handle_${cfg.tag}`, handleGeo, matHazard);
        handle.position.set(cfg.leafDir * (leafW - 0.06), 0, L.shutterThick + 0.016);
        off.add(handle);
    }
    leafGeo.dispose();
    ribGeo.dispose();
    handleGeo.dispose();
    hingeGeo.dispose();

    // 5. Exterior Stencil Decal on unobstructed center of lower wall
    mountSurfaceDecal('decal_bunker_stencil', lowerWallMesh, matStencilDecal, [0.76, 0.34], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 6. Optional Blast Hood, Caged Bulkhead Lamp & Conduit (hasBlastFixtures)
    if (hasBlastFixtures) {
        const hoodY = L.portTopY + 0.11;
        const hoodProfile = [
            [0.0, 0.0],
            [0.24, -0.08],
            [0.24, -0.02],
            [0.04, 0.07],
            [0.0, 0.07]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.portW + 0.16, 0.010, {
            axis: 'x',
            cornerRadius: 0.008
        }));
        const hoodMesh = markNamedPart(makeMesh('bunker_blast_hood', hoodGeo, matArmorSteel));
        hoodMesh.position.set(0, hoodY, L.wallD * 0.5 - 0.01);
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const gussetGeo = makeRoundedBox(0.032, 0.11, 0.16, 0.006, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gusset = makeMesh(`blast_hood_gusset_${tag}`, gussetGeo, matDarkIron);
            gusset.position.set(sgn * (L.portW * 0.5 + 0.04), hoodY - 0.01, L.wallD * 0.5 + 0.07);
            animGroup.add(gusset);
        }
        gussetGeo.dispose();

        // Bulkhead warning lamp mounted cleanly above the blast hood (off-center right for hero asymmetry)
        const lampX = 0.36;
        const lampY = Math.min(L.wallH - L.corniceH - 0.14, hoodY + 0.24);
        const lampBaseGeo = makeRoundedBox(0.16, 0.11, 0.055, 0.012, 2, 2.4);
        const lampBase = markNamedPart(makeMesh('bulkhead_lamp_base', lampBaseGeo, matDarkIron));
        lampBase.position.set(lampX, lampY, L.wallD * 0.5 + 0.022);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const lampCoreGeo = makeRoundedBox(0.11, 0.062, 0.044, 0.014, 2, 2.2);
        const lampCore = markNamedPart(makeMesh('bulkhead_lamp_core', lampCoreGeo, matLampCore, false));
        lampCore.position.set(lampX, lampY, L.wallD * 0.5 + 0.056);
        animGroup.add(lampCore);
        lampCoreGeo.dispose();

        const lampGlassGeo = makeRoundedBox(0.135, 0.084, 0.062, 0.018, 2, 2.2);
        const lampGlass = makeMesh('bulkhead_lamp_glass', lampGlassGeo, matLampGlass, false);
        lampGlass.position.set(lampX, lampY, L.wallD * 0.5 + 0.062);
        animGroup.add(lampGlass);
        lampGlassGeo.dispose();

        const cageBarGeo = makeRoundedBox(0.15, 0.012, 0.014, 0.003, 1, 2.2);
        for (const [ci, cy] of [[1, -0.024], [2, 0.024]]) {
            const bar = makeMesh(`bulkhead_lamp_cage_${ci}`, cageBarGeo, matDarkIron);
            bar.position.set(lampX, lampY + cy, L.wallD * 0.5 + 0.096);
            animGroup.add(bar);
        }
        cageBarGeo.dispose();

        makeStrutBetween(
            'bulkhead_lamp_conduit',
            [lampX + 0.07, lampY, L.wallD * 0.5 + 0.02],
            [0.74, lampY, L.wallD * 0.5 + 0.02],
            0.014,
            matDarkIron,
            { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
    }

    // 7. Configurable Top Parapet Trim (strictly within |x| <= 0.96m for 2.000m grid lock)
    const topY = L.wallH;
    const ringGeo = new THREE.TorusGeometry(0.042, 0.011, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const liftRing = makeMesh(`top_lifting_ring_${tag}`, ringGeo, matDarkIron);
        liftRing.position.set(sgn * 0.72, topY + 0.028, 0);
        animGroup.add(liftRing);
    }
    ringGeo.dispose();

    if (topTrimStyle === 'castellated_merlons') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, L.corniceD - 0.06, 0.016, 2, L.smooth));
        const guardGeo = makeRoundedBox(0.42, 0.032, L.corniceD - 0.04, 0.008, 1, 2.5);
        for (const [mi, mx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
            const merlon = markNamedPart(makeMesh(`parapet_merlon_${mi}`, merlonGeo, matConcreteTrim));
            merlon.position.set(mx, topY + 0.11, 0);
            animGroup.add(merlon);

            const guard = makeMesh(`parapet_merlon_guard_${mi}`, guardGeo, matArmorSteel);
            guard.position.set(mx, topY + 0.23, 0);
            animGroup.add(guard);
        }
        merlonGeo.dispose();
        guardGeo.dispose();
    } else if (topTrimStyle === 'razor_barricade') {
        const basePlateGeo = makeRoundedBox(0.11, 0.028, 0.14, 0.006, 1, 2.4);
        const postXs = [-0.76, 0.0, 0.76];
        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const plate = makeMesh(`barricade_base_${i + 1}`, basePlateGeo, matDarkIron);
            plate.position.set(px, topY + 0.008, 0.04);
            animGroup.add(plate);

            makeStrutBetween(
                `barricade_post_${i + 1}`,
                [px, topY, 0.04],
                [px, topY + 0.34, 0.16],
                0.022,
                matArmorSteel,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );
        }
        basePlateGeo.dispose();

        for (const [ri, frac] of [[1, 0.42], [2, 0.88]]) {
            const ry = topY + 0.34 * frac;
            const rz = 0.04 + 0.12 * frac;
            makeStrutBetween(
                `barricade_rail_${ri}`,
                [-0.92, ry, rz],
                [0.92, ry, rz],
                0.014,
                matDarkIron,
                { embed: 0.012, radialSeg: 8, parent: animGroup }
            );
        }

        const coilGeo = new THREE.TorusGeometry(0.105, 0.010, 6, 14);
        for (let ci = 0; ci < 5; ci++) {
            const cx = -0.72 + ci * 0.36;
            const coil = makeMesh(`barricade_coil_${ci + 1}`, coilGeo, matArmorSteel);
            coil.position.set(cx, topY + 0.22, 0.06);
            coil.rotation.set(0.28, 0.55, 0.18);
            animGroup.add(coil);
        }
        coilGeo.dispose();
    }

    // 8. Interior Bunker Corridor Detail (-Z Back Face for 4-view polish)
    const kickGeo = makeRoundedBox(1.88, 0.24, 0.026, 0.006, 1, 2.5);
    const kickplate = makeMesh('back_steel_kickplate', kickGeo, matArmorSteel);
    kickplate.position.set(0, 0.14, -L.dadoD * 0.5 - 0.006);
    animGroup.add(kickplate);
    kickGeo.dispose();

    const ammoLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96, 0.048, 0.18, 0.008, 1, 2.5));
    const ammoLedge = markNamedPart(makeMesh('back_ammo_ledge', ammoLedgeGeo, matArmorSteel));
    ammoLedge.position.set(0, L.portBotY - 0.14, -L.wallD * 0.5 - 0.08);
    animGroup.add(ammoLedge);
    ammoLedgeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `back_ledge_brace_${tag}`,
            [sgn * 0.36, L.portBotY - 0.16, -L.wallD * 0.5 - 0.14],
            [sgn * 0.36, L.portBotY - 0.36, -L.wallD * 0.5 + 0.01],
            0.016,
            matDarkIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
    }

    makeStrutBetween(
        'back_utility_conduit',
        [-0.78, L.dadoH - 0.04, -L.wallD * 0.5 - 0.032],
        [-0.78, L.wallH - L.corniceH + 0.02, -L.wallD * 0.5 - 0.032],
        0.024,
        matDarkIron,
        { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
    const clampGeo = makeRoundedBox(0.088, 0.042, 0.062, 0.006, 1, 2.4);
    for (const [ci, cy] of [[1, 0.96], [2, 2.08]]) {
        const clampMesh = makeMesh(`back_conduit_clamp_${ci}`, clampGeo, matArmorSteel);
        clampMesh.position.set(-0.78, Math.min(cy, L.wallH - L.corniceH - 0.12), -L.wallD * 0.5 - 0.022);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const ventGeo = makeRecessedPanel(0.36, 0.24, 0.042, 0.035, 0.024, 0.006, { upAxis: '-z' });
    const ventGrille = makeMesh('back_vent_grille', ventGeo, matDarkIron);
    ventGrille.position.set(0.68, L.dadoH + 0.34, -L.wallD * 0.5 - 0.014);
    animGroup.add(ventGrille);
    ventGeo.dispose();

    // 9. Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.portTopY + 0.24, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.portBotY - 0.116, -L.wallD * 0.5 - 0.08], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bunker_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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