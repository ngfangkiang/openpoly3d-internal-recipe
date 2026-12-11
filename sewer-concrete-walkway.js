// Asset: sewer_concrete_walkway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular sewer concrete walkway with scrolling drainage channel, recessed floor grate, curb coping, optional safety handrail & cast-iron utility pipe/bulkhead lamp.

export const meta = {
    id: 'sewer_concrete_walkway',
    name: 'Sewer Concrete Walkway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_surface', 'tiling_walkway', 'drainage_channel'],
    sceneTags: ['sewer', 'concrete', 'walkway', 'modular', 'drainage', 'underground', 'industrial', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_concrete', options: ['urban_concrete', 'mossy_cistern', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        walkwayDepth: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        deckHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.48, step: 0.04 },
        hasHandrail: { type: 'boolean', group: 'structure', default: true },
        hasUtilityPipe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Urban Sewer Walkway',
            values: { colorway: 'urban_concrete', accentColor: '', walkwayDepth: 2.0, deckHeight: 0.36, hasHandrail: true, hasUtilityPipe: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Concrete Ledge',
            values: { colorway: 'urban_concrete', accentColor: '', walkwayDepth: 1.6, deckHeight: 0.28, hasHandrail: false, hasUtilityPipe: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Hazard Conduit',
            values: { colorway: 'industrial_hazard', accentColor: '', walkwayDepth: 2.4, deckHeight: 0.48, hasHandrail: true, hasUtilityPipe: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Cistern Night',
            values: { colorway: 'mossy_cistern', accentColor: '#FF9E2C', walkwayDepth: 2.0, deckHeight: 0.40, hasHandrail: true, hasUtilityPipe: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Pipe Cistern',
            values: { colorway: 'mossy_cistern', accentColor: '#3FB950', walkwayDepth: 2.2, deckHeight: 0.36, hasHandrail: false, hasUtilityPipe: true, nightMode: false }
        }
    },
    relatedAssets: ['sewer_vault_arch_wall', 'sewer_iron_sluice_gate', 'sewer_corner_junction_walkway', 'sewer_drainage_pipe_outlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeVfxAlphaGradient,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_concrete', 'mossy_cistern', 'industrial_hazard'], 'urban_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const walkwayDepth = clamp(options.walkwayDepth, 1.6, 2.4, 2.0);
    const deckHeight = clamp(options.deckHeight, 0.28, 0.48, 0.36);
    const hasHandrail = options.hasHandrail !== undefined ? Boolean(options.hasHandrail) : true;
    const hasUtilityPipe = options.hasUtilityPipe !== undefined ? Boolean(options.hasUtilityPipe) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, walkwayDepth, deckHeight, hasHandrail, hasUtilityPipe, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_concrete: {
            concrete: '#7D848C', concreteDark: '#525860', curb: '#6A717A',
            iron: '#3A424C', pipe: '#49525C', valve: '#C9483B',
            water: '#2F6F62', lamp: '#FF9E2C', hazard: '#E8B838'
        },
        mossy_cistern: {
            concrete: '#69756C', concreteDark: '#444F47', curb: '#58665B',
            iron: '#343D3B', pipe: '#434E4A', valve: '#D4A24C',
            water: '#2B7A5E', lamp: '#FFAE42', hazard: '#C8A848'
        },
        industrial_hazard: {
            concrete: '#737982', concreteDark: '#484D56', curb: '#5E646E',
            iron: '#2E343D', pipe: '#3F4854', valve: '#D95338',
            water: '#2C5E68', lamp: '#FF9E2C', hazard: '#F2B824'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const bedH = 0.12;
    const channelD = walkwayDepth * 0.36;
    const lipD = 0.16;
    const walkD = walkwayDepth - channelD;
    const rearCurbH = 0.24;
    const aoMaxY = deckHeight + rearCurbH + (hasHandrail ? 0.96 : 0.42);

    const L = strictLayout({
        tileW: 2.0,
        totalD: walkwayDepth,
        bedH,
        deckH: deckHeight,
        lipD,
        lipH: 0.12,
        channelD,
        walkD,
        walkCenterZ: -walkwayDepth * 0.5 + walkD * 0.5,
        walkFrontZ: -walkwayDepth * 0.5 + walkD,
        slabThick: 0.045,
        curbD: 0.14,
        curbRise: 0.024,
        rearCurbD: 0.18,
        rearCurbH,
        waterD: channelD - lipD - 0.012,
        waterCenterZ: -walkwayDepth * 0.5 + walkD + (channelD - lipD) * 0.5,
        waterY: bedH + 0.068,
        railH: 0.90,
        rPost: 0.024,
        rRail: 0.020,
        rPipe: 0.062,
        rValve: 0.115,
        rScupper: 0.036,
        aoMaxY
    });

    const smoothVal = clamp(roleProfile.smoothness || 2.4, 2.15, 2.65, 2.45);
    const matConcrete = makeMat('mat_sewer_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.aoMaxY]
    });
    const matConcreteDark = makeMat('mat_sewer_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.aoMaxY]
    });
    const matCurb = makeMat('mat_sewer_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.aoMaxY]
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matPipe = makeMat('mat_sewer_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matValve = makeMat('mat_sewer_valve', 'metal_hardware', {
        color: pal.valve, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.80
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 407,
        colorRamp: ['#193B36', pal.water, '#5CA694', '#AEE0CE']
    });
    causticsTex.repeat.set(2.0, 1.0);
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, map: causticsTex,
        roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.24 : 0.04,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.24
    });
    registerMaterialEffect(matWater, { scrollUV: [0.16, 0.0] });

    const matLampGlow = makeMat('mat_sewer_lamp_glow', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_sewer_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A30';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = Math.round(w * 0.11);
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.7, 0);
            ctx.lineTo(sx + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(28,32,38,0.88)';
        ctx.fillRect(Math.round(w * 0.22), Math.round(h * 0.18), Math.round(w * 0.56), Math.round(h * 0.64));
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = Math.max(3, Math.round(h * 0.05));
        ctx.strokeRect(Math.round(w * 0.22), Math.round(h * 0.18), Math.round(w * 0.56), Math.round(h * 0.64));
        ctx.fillStyle = '#F5F7FA';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 512, height: 128, roughness: 0.56, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_concrete;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_sewer_concrete) matByName.mat_sewer_concrete.color.set(p.concrete);
        if (matByName.mat_sewer_concrete_dark) matByName.mat_sewer_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_sewer_curb) matByName.mat_sewer_curb.color.set(p.curb);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_pipe) matByName.mat_sewer_pipe.color.set(p.pipe);
        if (matByName.mat_sewer_valve) matByName.mat_sewer_valve.color.set(p.valve);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            setDayEmissive(matByName.mat_sewer_water, p.water, 0.04);
            setNightEmissive(matByName.mat_sewer_water, p.water, 0.24);
        }
        if (matByName.mat_sewer_lamp_glow) {
            matByName.mat_sewer_lamp_glow.color.set(lHex);
            setDayEmissive(matByName.mat_sewer_lamp_glow, lHex, 0.28);
            setNightEmissive(matByName.mat_sewer_lamp_glow, lHex, 1.65);
        }
    });

    // 1. Primary Structural Concrete Base & Channel Envelope (exact 2.000m flat X mating faces)
    const baseGeo = makeRoundedBox(L.tileW, L.bedH, L.totalD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const baseMesh = markNamedPart(makeMesh('sewer_foundation_base', baseGeo, matConcreteDark));
    baseMesh.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(baseMesh);

    const subDeckH = L.deckH - L.bedH - L.slabThick;
    const subDeckGeo = makeRoundedBox(L.tileW, subDeckH, L.walkD - 0.012, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const subDeckMesh = markNamedPart(makeMesh('sewer_walkway_subdeck', subDeckGeo, matConcrete));
    subDeckMesh.position.set(0, L.bedH + subDeckH * 0.5, L.walkCenterZ);
    animGroup.add(subDeckMesh);

    const lipGeo = makeRoundedBox(L.tileW, L.lipH, L.lipD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const lipMesh = markNamedPart(makeMesh('sewer_front_lip', lipGeo, matCurb));
    lipMesh.position.set(0, L.bedH + L.lipH * 0.5, L.totalD * 0.5 - L.lipD * 0.5);
    animGroup.add(lipMesh);

    const rearCurbGeo = makeRoundedBox(L.tileW, L.rearCurbH, L.rearCurbD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const rearCurbMesh = markNamedPart(makeMesh('sewer_rear_curb', rearCurbGeo, matCurb));
    rearCurbMesh.position.set(0, L.deckH + L.rearCurbH * 0.5, -L.totalD * 0.5 + L.rearCurbD * 0.5);
    animGroup.add(rearCurbMesh);

    // 2. Segmented Concrete Paver Slabs, Expansion Joint & Curb Coping
    const slabD = L.walkD - L.curbD - L.rearCurbD - 0.012;
    const slabZ = -L.totalD * 0.5 + L.rearCurbD + 0.006 + slabD * 0.5;
    const slabW = 0.986;
    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, L.slabThick, slabD, 0.010, 2, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slab = markNamedPart(makeMesh(`walkway_slab_${tag}`, slabGeo, matConcrete));
        slab.position.set(sgn * 0.503, L.deckH - L.slabThick * 0.5, slabZ);
        animGroup.add(slab);
    }
    slabGeo.dispose();

    const jointStrip = makeMesh('walkway_expansion_strip', makeRoundedBox(0.018, L.slabThick - 0.008, slabD - 0.016, 0.004, 1, 2.4), matConcreteDark);
    jointStrip.position.set(0, L.deckH - L.slabThick * 0.5 - 0.002, slabZ);
    animGroup.add(jointStrip);

    const copingH = L.slabThick + L.curbRise;
    const copingZ = L.walkFrontZ - L.curbD * 0.5;
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.988, copingH, L.curbD, 0.014, 2, smoothVal));
    let copingLMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coping = markNamedPart(makeMesh(`curb_coping_${tag}`, copingGeo, matCurb));
        coping.position.set(sgn * 0.502, L.deckH - L.slabThick + copingH * 0.5, copingZ);
        animGroup.add(coping);
        if (sgn > 0) copingLMesh = coping;
    }
    copingGeo.dispose();

    // Concrete curb scupper drain outlets discharging into sewer channel
    const scupperGeo = new THREE.CylinderGeometry(L.rScupper, L.rScupper, 0.10, 12);
    scupperGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sx] of [[-0.56, 1], [0.56, 2]].map(([x, i]) => [i, x])) {
        const scupper = makeMesh(`curb_drain_scupper_${idx}`, scupperGeo, matIron);
        scupper.position.set(sx, L.bedH + subDeckH * 0.58, L.walkFrontZ + 0.018);
        animGroup.add(scupper);
    }
    scupperGeo.dispose();

    // 3. Recessed Floor Storm Grate (inboard on left slab)
    const grateW = 0.44;
    const grateD = Math.min(0.36, slabD * 0.52);
    const grateX = -0.48;
    const grateFrame = markNamedPart(makeMesh('floor_grate_frame', makeRecessedPanel(grateW, 0.026, grateD, 0.036, 0.018, 0.006, { upAxis: '+y' }), matIron));
    grateFrame.position.set(grateX, L.deckH + 0.004, slabZ + 0.02);
    animGroup.add(grateFrame);

    const barGeo = makeRoundedBox(grateW - 0.072, 0.012, 0.016, 0.003, 1, 2.5);
    for (let bi = 0; bi < 4; bi++) {
        const frac = (bi / 3) - 0.5;
        const bar = makeMesh(`floor_grate_bar_${bi + 1}`, barGeo, matPipe);
        bar.position.set(grateX, L.deckH + 0.009, slabZ + 0.02 + frac * (grateD - 0.11));
        animGroup.add(bar);
    }
    barGeo.dispose();

    // 4. Sewer Channel Water Surface & Sunken Channel Bed Stones
    const waterGeo = new THREE.PlaneGeometry(L.tileW, L.waterD, 4, 2);
    waterGeo.rotateX(-Math.PI * 0.5);
    const waterMesh = markNamedPart(makeMesh('channel_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, L.waterCenterZ);
    animGroup.add(waterMesh);

    const stoneCoords = [
        [-0.74, -0.06, 0.055, 1.3],
        [-0.22, 0.07, 0.048, 1.1],
        [0.34, -0.04, 0.060, 1.4],
        [0.78, 0.05, 0.044, 1.2]
    ];
    for (let si = 0; si < stoneCoords.length; si++) {
        const [sx, szOff, rStone, stretchX] = stoneCoords[si];
        const stoneGeo = makeSmoothBlob(rStone, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.2, scaleX: stretchX, scaleY: 0.55, scaleZ: 0.9, seed: 300 + si * 19 });
        const stone = makeMesh(`channel_invert_stone_${si + 1}`, stoneGeo, matConcreteDark);
        stone.position.set(sx, L.bedH + rStone * 0.25, L.waterCenterZ + szOff);
        stone.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(stone);
    }

    // 5. Rear Curb Recessed Inspection Niche & Riveted Iron Access Hatch
    const nicheZ = -L.totalD * 0.5 + L.rearCurbD + 0.008;
    const nicheY = L.deckH + L.rearCurbH * 0.5;
    const accessNiche = markNamedPart(makeMesh('rear_access_niche', makeRecessedPanel(0.46, 0.16, 0.040, 0.028, 0.024, 0.006, { upAxis: '+z' }), matConcreteDark));
    accessNiche.position.set(0.0, nicheY, nicheZ);
    animGroup.add(accessNiche);

    const hatchPlate = markNamedPart(makeMesh('rear_access_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.11, 0.018, 0.005, 1, 2.6)), matIron));
    hatchPlate.position.set(0.0, nicheY, nicheZ + 0.004);
    animGroup.add(hatchPlate);

    const rivetGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.012, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetOffsets = [[-0.14, 0.032], [0.14, 0.032], [-0.14, -0.032], [0.14, -0.032]];
    for (let ri = 0; ri < rivetOffsets.length; ri++) {
        const rv = makeMesh(`rear_hatch_rivet_${ri + 1}`, rivetGeo, matValve);
        rv.position.set(rivetOffsets[ri][0], nicheY + rivetOffsets[ri][1], nicheZ + 0.015);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Hazard stripe decal mounted cleanly on curb front face (+Z)
    if (copingLMesh) {
        mountSurfaceDecal('curb_hazard_decal', copingLMesh, matHazardDecal, [0.56, 0.052], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 6. Optional Galvanized Safety Handrail Assembly (hasHandrail)
    if (hasHandrail) {
        const railBaseY = L.deckH + L.curbRise;
        const postXs = [-0.80, 0.0, 0.80];
        const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost * 1.08, L.railH, 10);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.11, 0.006, 1, 2.5));
        const collarGeo = new THREE.CylinderGeometry(L.rPost * 1.42, L.rPost * 1.42, 0.034, 10);

        for (let pi = 0; pi < postXs.length; pi++) {
            const px = postXs[pi];
            const plate = makeMesh(`handrail_baseplate_${pi + 1}`, plateGeo, matIron);
            plate.position.set(px, railBaseY + 0.006, copingZ);
            animGroup.add(plate);

            const post = markNamedPart(makeMesh(`handrail_stanchion_${pi + 1}`, postGeo, matIron));
            post.position.set(px, railBaseY + L.railH * 0.5, copingZ);
            animGroup.add(post);

            const collar = makeMesh(`handrail_collar_${pi + 1}`, collarGeo, matPipe);
            collar.position.set(px, railBaseY + L.railH * 0.52, copingZ);
            animGroup.add(collar);
        }
        postGeo.dispose();
        plateGeo.dispose();
        collarGeo.dispose();

        const railLen = L.tileW - 0.004;
        const railGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, railLen, 10);
        railGeo.rotateZ(Math.PI * 0.5);

        const topRail = markNamedPart(makeMesh('handrail_top_bar', railGeo, matPipe));
        topRail.position.set(0, railBaseY + L.railH - 0.012, copingZ);
        animGroup.add(topRail);

        const midRail = markNamedPart(makeMesh('handrail_mid_bar', railGeo, matPipe));
        midRail.position.set(0, railBaseY + L.railH * 0.52, copingZ);
        animGroup.add(midRail);
        railGeo.dispose();

        const kickplate = markNamedPart(makeMesh('handrail_toe_kickplate', makeRoundedBox(railLen, 0.095, 0.018, 0.004, 1, 2.5), matIron));
        kickplate.position.set(0, railBaseY + 0.068, copingZ + 0.022);
        animGroup.add(kickplate);

        const signPlate = markNamedPart(makeMesh('handrail_warning_plate', makeRoundedBox(0.46, 0.14, 0.016, 0.005, 1, 2.5), matIron));
        signPlate.position.set(0, railBaseY + L.railH * 0.72, copingZ + 0.020);
        animGroup.add(signPlate);
        mountSurfaceDecal('handrail_warning_decal', signPlate, matHazardDecal, [0.42, 0.11], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 7. Optional Cast-Iron Sewer Utility Pipe, Valve Wheel & Bulkhead Lamp (hasUtilityPipe)
    if (hasUtilityPipe) {
        const pipeY = L.deckH + L.rearCurbH + L.rPipe + 0.055;
        const pipeZ = -L.totalD * 0.5 + L.rearCurbD * 0.52;
        const pipeLen = L.tileW - 0.004;

        const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, pipeLen, 14);
        pipeGeo.rotateZ(Math.PI * 0.5);
        const pipeMesh = markNamedPart(makeMesh('utility_sewer_pipe', pipeGeo, matPipe));
        pipeMesh.position.set(0, pipeY, pipeZ);
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        // Clamped saddle brackets & pipe flange collars
        const saddlePts = [[-0.045, 0], [0.045, 0], [0.036, 0.095], [-0.036, 0.095]];
        const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.06, 0.006, { axis: 'z', cornerRadius: 0.006 }));
        const ringGeo = new THREE.CylinderGeometry(L.rPipe * 1.24, L.rPipe * 1.24, 0.044, 14);
        ringGeo.rotateZ(Math.PI * 0.5);
        const clampXs = [-0.76, 0.0, 0.76];
        for (let ci = 0; ci < clampXs.length; ci++) {
            const cx = clampXs[ci];
            const saddle = makeMesh(`pipe_saddle_bracket_${ci + 1}`, saddleGeo, matIron);
            saddle.position.set(cx, L.deckH + L.rearCurbH - 0.015, pipeZ);
            animGroup.add(saddle);

            const ring = makeMesh(`pipe_flange_ring_${ci + 1}`, ringGeo, matIron);
            ring.position.set(cx, pipeY, pipeZ);
            animGroup.add(ring);
        }
        saddleGeo.dispose();
        ringGeo.dispose();

        // Asymmetric hero pressure-valve wheel on left (-X)
        const valveX = -0.38;
        const valveTee = makeMesh('pipe_valve_tee', new THREE.CylinderGeometry(L.rPipe * 0.62, L.rPipe * 0.62, 0.12, 10), matIron);
        valveTee.rotation.x = Math.PI * 0.5;
        valveTee.position.set(valveX, pipeY, pipeZ + 0.065);
        animGroup.add(valveTee);

        const valveWheel = markNamedPart(makeMesh('pipe_valve_wheel', new THREE.TorusGeometry(L.rValve, 0.015, 8, 16), matValve));
        valveWheel.position.set(valveX, pipeY, pipeZ + 0.125);
        animGroup.add(valveWheel);

        const spokeGeo = makeRoundedBox(L.rValve * 1.88, 0.018, 0.016, 0.004, 1, 2.4);
        for (let vi = 0; vi < 2; vi++) {
            const spoke = makeMesh(`pipe_valve_spoke_${vi + 1}`, spokeGeo, matValve);
            spoke.position.set(valveX, pipeY, pipeZ + 0.125);
            spoke.rotation.z = vi * Math.PI * 0.5 + 0.35;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();

        // Asymmetric caged bulkhead service lamp on right (+X)
        const lampX = 0.54;
        const postH = 0.44;
        const lampPost = markNamedPart(makeMesh('bulkhead_lamp_post', makeRoundedBox(0.16, postH, 0.15, 0.014, 2, smoothVal), matCurb));
        lampPost.position.set(lampX, L.deckH + L.rearCurbH + postH * 0.5 - 0.015, pipeZ);
        animGroup.add(lampPost);

        const lampHousing = markNamedPart(makeMesh('bulkhead_lamp_housing', makeRoundedBox(0.12, 0.16, 0.065, 0.014, 2, smoothVal), matIron));
        lampHousing.position.set(lampX, L.deckH + L.rearCurbH + postH - 0.11, pipeZ + 0.09);
        animGroup.add(lampHousing);

        const lampLensGeo = new THREE.SphereGeometry(0.044, 12, 10);
        lampLensGeo.scale(0.88, 1.25, 0.72);
        const lampLens = markNamedPart(makeMesh('bulkhead_lamp_lens', lampLensGeo, matLampGlow, false));
        lampLens.position.set(lampX, L.deckH + L.rearCurbH + postH - 0.11, pipeZ + 0.122);
        animGroup.add(lampLens);

        const lampCage = makeMesh('bulkhead_lamp_cage', new THREE.TorusGeometry(0.052, 0.007, 6, 12), matIron);
        lampCage.scale.set(0.9, 1.28, 1.0);
        lampCage.position.set(lampX, L.deckH + L.rearCurbH + postH - 0.11, pipeZ + 0.128);
        animGroup.add(lampCage);
    }

    // 8. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('tile_center', animGroup, [0, L.deckH, L.walkCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_walkway_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, L.walkCenterZ],
        halfExtents: [L.tileW * 0.5, L.deckH * 0.5, L.walkD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_sewer_channel', type: 'box', parentNode: animGroup,
        center: [0, L.bedH * 0.5, L.waterCenterZ],
        halfExtents: [L.tileW * 0.5, L.bedH * 0.5, L.channelD * 0.5],
        layer: 'terrain'
    });
    if (hasHandrail) {
        addCollider({
            name: 'col_safety_handrail', type: 'box', parentNode: animGroup,
            center: [0, L.deckH + L.curbRise + L.railH * 0.5, copingZ],
            halfExtents: [L.tileW * 0.5, L.railH * 0.5, 0.06],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}