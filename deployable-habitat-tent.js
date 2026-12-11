// Asset: deployable_habitat_tent | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Pressurized inflatable expedition habitat tent with exoskeleton ribs, recessed airlock,
// rear HVAC bay, side portholes, guy-lines, and toggleable solar/comms/O2 modules.

export const meta = {
    id: 'deployable_habitat_tent',
    name: 'Deployable Habitat Tent',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'habitat', 'tent', 'scifi', 'exoplanet', 'expedition', 'shelter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.6, step: 0.2 },
        hasCommsAndSolar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Outpost Tent', values: { colorway: 'lunar_white', accentColor: '', tentWidth: 3.8, hasCommsAndSolar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Bivouac', values: { colorway: 'lunar_white', accentColor: '', tentWidth: 3.2, hasCommsAndSolar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mars Command Habitat', values: { colorway: 'mars_ochre', accentColor: '', tentWidth: 4.6, hasCommsAndSolar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Beacon', values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', tentWidth: 4.0, hasCommsAndSolar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Base Shelter', values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', tentWidth: 4.2, hasCommsAndSolar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['exoplanet_solar_relay', 'expedition_cargo_crate', 'planetary_drill_rig', 'astro_rover_scout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'arctic_cobalt'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.2, 4.6, 3.8);
    const hasCommsAndSolar = options.hasCommsAndSolar !== undefined ? Boolean(options.hasCommsAndSolar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasCommsAndSolar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { fabric: '#ECEFF4', trim: '#3D4654', accent: '#E86A2C', plinth: '#7B828E', glow: '#FF9E2C' },
        mars_ochre: { fabric: '#E8D5BE', trim: '#463F3A', accent: '#C84B31', plinth: '#8C6A54', glow: '#FFAD33' },
        arctic_cobalt: { fabric: '#DCE8F5', trim: '#2E3B4E', accent: '#2F6FD6', plinth: '#6E7F91', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentWidth + 1.55) * S,
        plinthH: 0.22 * S,
        plinthD: 5.45 * S,
        tentW: tentWidth * S,
        tentH: 2.38 * S,
        tentD: 3.76 * S,
        airlockW: 1.48 * S,
        airlockH: 1.76 * S,
        airlockD: 0.64 * S,
        rRib: 0.095 * S,
        rPort: 0.30 * S,
        rTank: 0.20 * S,
        rStake: 0.055 * S,
        rDish: 0.42 * S,
        hasCommsAndSolar: hasCommsAndSolar ? 1 : 0
    });

    const matPlinth = makeMat('mat_hab_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matFabric = makeMat('mat_hab_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_hab_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.06
    });
    const matMetal = makeMat('mat_hab_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSolar = makeMat('mat_hab_solar', 'secondary_trim', {
        color: '#1E3554', roughness: 0.20, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_hab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_hab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hab_plinth) matByName.mat_hab_plinth.color.set(p.plinth);
        if (matByName.mat_hab_fabric) matByName.mat_hab_fabric.color.set(p.fabric);
        if (matByName.mat_hab_trim) matByName.mat_hab_trim.color.set(p.trim);
        if (matByName.mat_hab_accent) matByName.mat_hab_accent.color.set(p.accent);
        if (matByName.mat_hab_glow) {
            matByName.mat_hab_glow.color.set(g);
            setDayEmissive(matByName.mat_hab_glow, g, 0.22);
            setNightEmissive(matByName.mat_hab_glow, g, 1.50);
        }
    });

    const baseY = L.plinthH - 0.018 * S;
    const halfTentW = L.tentW * 0.5;
    const halfTentD = L.tentD * 0.5;

    const plinth = markNamedPart(makeMesh('hab_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fp = makeMesh(`hab_pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            fp.position.set(sx * (L.plinthW * 0.5 - 0.28 * S), L.plinthH + 0.03 * S, sz * (L.plinthD * 0.5 - 0.28 * S));
            animGroup.add(fp);
        }
    }
    footGeo.dispose();

    const floorSkirt = markNamedPart(makeMesh('hab_floor_skirt', makeRoundedBox(L.tentW + 0.14 * S, 0.24 * S, L.tentD + 0.12 * S, 0.06 * S, 2, 2.45), matTrim));
    floorSkirt.position.set(0, baseY + 0.11 * S, 0);
    animGroup.add(floorSkirt);

    const archPts = [];
    const archSteps = 12;
    for (let i = 0; i <= archSteps; i++) {
        const th = (i / archSteps) * Math.PI;
        const rawX = Math.cos(th);
        const rawY = Math.sin(th);
        const bulge = 1.0 + 0.08 * Math.sin(th * 2.0) * (rawY < 0.65 ? 1 : 0);
        const u = rawX * 0.5 * bulge;
        const v = Math.pow(Math.max(0, rawY), 0.82);
        archPts.push([u, v]);
    }

    const canopyPath = [
        [0, baseY + 0.06 * S, -halfTentD],
        [0, baseY + 0.06 * S, -halfTentD * 0.5],
        [0, baseY + 0.06 * S, 0],
        [0, baseY + 0.06 * S, halfTentD * 0.5],
        [0, baseY + 0.06 * S, halfTentD]
    ];
    const canopyStations = [
        { t: 0.0, profile: archPts, scaleX: L.tentW * 0.94, scaleY: L.tentH * 0.94 },
        { t: 0.25, profile: archPts, scaleX: L.tentW * 1.01, scaleY: L.tentH * 1.0 },
        { t: 0.5, profile: archPts, scaleX: L.tentW * 1.03, scaleY: L.tentH * 1.02 },
        { t: 0.75, profile: archPts, scaleX: L.tentW * 1.01, scaleY: L.tentH * 1.0 },
        { t: 1.0, profile: archPts, scaleX: L.tentW * 0.94, scaleY: L.tentH * 0.94 }
    ];
    const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const canopyMesh = markNamedPart(makeMesh('hab_canopy_main', canopyGeo, matFabric));
    animGroup.add(canopyMesh);

    const roofTopY = baseY + 0.06 * S + L.tentH * 1.02;

    const ribZs = [-halfTentD * 0.78, -halfTentD * 0.26, halfTentD * 0.26, halfTentD * 0.78];
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    for (const [ri, rz] of ribZs.entries()) {
        const zFrac = Math.abs(rz) / halfTentD;
        const spanScale = 1.025 - 0.06 * zFrac * zFrac;
        const ribPts = [];
        for (let k = 0; k <= 12; k++) {
            const th = (k / 12) * Math.PI;
            const px = Math.cos(th) * (halfTentW * spanScale + L.rRib * 0.55);
            const py = baseY + 0.08 * S + Math.pow(Math.max(0, Math.sin(th)), 0.82) * (L.tentH * spanScale + L.rRib * 0.5);
            ribPts.push([px, py, rz]);
        }
        const ribMat = (ri === 1 || ri === 2) ? matAccent : matTrim;
        const ribGeo = makeTaperedTube(ribPts, L.rRib, 16, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1] });
        const ribMesh = makeMesh(`hab_arch_rib_${ri + 1}`, ribGeo, ribMat);
        animGroup.add(ribMesh);

        for (const sx of [-1, 1]) {
            const shoe = makeMesh(`hab_rib_shoe_${ri + 1}_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matMetal);
            shoe.position.set(sx * (halfTentW * spanScale + 0.07 * S), baseY + 0.12 * S, rz);
            animGroup.add(shoe);
        }
    }
    shoeGeo.dispose();

    const roofSpine = markNamedPart(makeMesh('hab_roof_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, L.tentD * 0.86, 0.04 * S, 2, 2.45)), matTrim));
    roofSpine.position.set(0, roofTopY + 0.03 * S, 0);
    animGroup.add(roofSpine);

    const skyFrameGeo = makeLatheProfile([[0, 0], [0.42 * S, 0], [0.44 * S, 0.06 * S], [0.36 * S, 0.12 * S], [0, 0.12 * S]], 14);
    const skylightBase = makeMesh('hab_skylight_bezel', skyFrameGeo, matMetal);
    skylightBase.position.set(0, roofTopY + 0.09 * S, 0.42 * S);
    const skyGlowGeo = makeLatheProfile([[0, 0.04 * S], [0.32 * S, 0.04 * S], [0.28 * S, 0.15 * S], [0.14 * S, 0.21 * S], [0, 0.22 * S]], 14);
    const skylightDome = makeMesh('hab_skylight_dome', skyGlowGeo, matGlow, false);
    skylightDome.position.set(0, roofTopY + 0.09 * S, 0.42 * S);
    animGroup.add(skylightBase, skylightDome);

    const airlockCenterZ = halfTentD + L.airlockD * 0.34;
    const airlockFrontZ = airlockCenterZ + L.airlockD * 0.5;
    const airlockBody = markNamedPart(makeMesh('hab_airlock_tunnel', makeRoundedBox(L.airlockW, L.airlockH, L.airlockD, 0.07 * S, 2, 2.45), matTrim));
    airlockBody.position.set(0, baseY + L.airlockH * 0.5, airlockCenterZ);
    animGroup.add(airlockBody);

    const airlockCollar = makeMesh('hab_airlock_collar', makeRoundedBox(L.airlockW + 0.12 * S, L.airlockH + 0.10 * S, 0.16 * S, 0.04 * S, 2, 2.5), matAccent);
    airlockCollar.position.set(0, baseY + L.airlockH * 0.5, halfTentD - 0.02 * S);
    animGroup.add(airlockCollar);

    const airlockDoor = markNamedPart(makeMesh('hab_airlock_door', makeRecessedPanel(1.06 * S, 1.44 * S, 0.18 * S, 0.11 * S, 0.12 * S, 0.02 * S, { face: '+z' }), matMetal));
    airlockDoor.position.set(0, baseY + 0.80 * S, airlockFrontZ + 0.03 * S);
    animGroup.add(airlockDoor);

    const doorPortBezel = makeMesh('hab_door_port_bezel', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.25 * S, 0.05 * S], [0.20 * S, 0.07 * S], [0, 0.07 * S]], 14), matTrim);
    doorPortBezel.rotation.x = Math.PI * 0.5;
    doorPortBezel.position.set(0, baseY + 1.04 * S, airlockFrontZ + 0.07 * S);
    const doorPortGlow = makeMesh('hab_door_port_glow', makeLatheProfile([[0, 0.01 * S], [0.18 * S, 0.01 * S], [0.17 * S, 0.08 * S], [0, 0.09 * S]], 12), matGlow, false);
    doorPortGlow.rotation.x = Math.PI * 0.5;
    doorPortGlow.position.set(0, baseY + 1.04 * S, airlockFrontZ + 0.075 * S);
    animGroup.add(doorPortBezel, doorPortGlow);

    makeStrutBetween('hab_door_handle', [0.24 * S, baseY + 0.72 * S, airlockFrontZ + 0.13 * S], [0.24 * S, baseY + 0.96 * S, airlockFrontZ + 0.13 * S], 0.022 * S, matAccent, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('hab_door_handle_top', [0.24 * S, baseY + 0.96 * S, airlockFrontZ + 0.05 * S], [0.24 * S, baseY + 0.96 * S, airlockFrontZ + 0.13 * S], 0.018 * S, matAccent, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('hab_door_handle_bot', [0.24 * S, baseY + 0.72 * S, airlockFrontZ + 0.05 * S], [0.24 * S, baseY + 0.72 * S, airlockFrontZ + 0.13 * S], 0.018 * S, matAccent, { parent: animGroup, embed: 0.01 * S });

    const airlockHood = markNamedPart(makeMesh('hab_airlock_hood', makeRoundedBox(L.airlockW + 0.18 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.45), matFabric));
    airlockHood.position.set(0, baseY + L.airlockH + 0.06 * S, airlockFrontZ + 0.06 * S);
    airlockHood.rotation.x = 0.12;
    animGroup.add(airlockHood);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`hab_hood_strut_${sx > 0 ? 'l' : 'r'}`, [sx * 0.62 * S, baseY + L.airlockH - 0.34 * S, airlockFrontZ - 0.02 * S], [sx * 0.62 * S, baseY + L.airlockH - 0.02 * S, airlockFrontZ + 0.24 * S], 0.026 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
    }

    const entryRamp = makeMesh('hab_entry_ramp', makeRoundedBox(1.24 * S, 0.10 * S, 0.44 * S, 0.02 * S, 1, 2.5), matMetal);
    entryRamp.position.set(0, L.plinthH + 0.03 * S, airlockFrontZ + 0.20 * S);
    entryRamp.rotation.x = 0.18;
    animGroup.add(entryRamp);

    const badgeMat = makeCanvasDecal('mat_hab_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.accent, accentColor: '#FFFFFF' });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HAB-04', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.14 });
    mountSurfaceDecal('hab_front_id_decal', airlockHood, badgeMat, [0.78 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const portHouseGeo = makeRoundedBox(0.24 * S, 0.66 * S, 0.66 * S, 0.06 * S, 2, 2.45);
    const portRingGeo = makeLatheProfile([[0, 0], [L.rPort, 0], [L.rPort * 1.04, 0.06 * S], [L.rPort * 0.84, 0.09 * S], [0, 0.09 * S]], 16);
    const portGlowGeo = makeLatheProfile([[0, 0.02 * S], [L.rPort * 0.78, 0.02 * S], [L.rPort * 0.74, 0.08 * S], [0, 0.09 * S]], 14);
    const portGlassGeo = makeLatheProfile([[0, 0.06 * S], [L.rPort * 0.80, 0.06 * S], [L.rPort * 0.72, 0.12 * S], [0, 0.14 * S]], 14);
    const portY = baseY + 1.12 * S;
    for (const sx of [-1, 1]) {
        for (const [pi, pz] of [-0.66 * S, 0.66 * S].entries()) {
            const px = sx * (halfTentW * 0.94);
            const ph = makeMesh(`hab_port_house_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, portHouseGeo, matTrim);
            ph.position.set(px, portY, pz);
            ph.rotation.z = sx * -0.26;
            const pr = makeMesh(`hab_port_ring_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, portRingGeo, matMetal);
            pr.position.set(px + sx * 0.09 * S, portY + 0.02 * S, pz);
            pr.rotation.z = sx * (-Math.PI * 0.5 - 0.26);
            const pg = makeMesh(`hab_port_glow_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, portGlowGeo, matGlow, false);
            pg.position.set(px + sx * 0.11 * S, portY + 0.025 * S, pz);
            pg.rotation.z = sx * (-Math.PI * 0.5 - 0.26);
            const pl = makeMesh(`hab_port_glass_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, portGlassGeo, matGlass, false);
            pl.position.set(px + sx * 0.12 * S, portY + 0.028 * S, pz);
            pl.rotation.z = sx * (-Math.PI * 0.5 - 0.26);
            animGroup.add(ph, pr, pg, pl);
        }
    }
    portHouseGeo.dispose(); portRingGeo.dispose(); portGlowGeo.dispose(); portGlassGeo.dispose();

    const rearUnitZ = -halfTentD - 0.20 * S;
    const rearPod = markNamedPart(makeMesh('hab_rear_hvac_pod', makeRecessedPanel(1.56 * S, 1.16 * S, 0.44 * S, 0.12 * S, 0.14 * S, 0.03 * S, { face: '-z' }), matTrim));
    rearPod.position.set(0, baseY + 0.60 * S, rearUnitZ);
    animGroup.add(rearPod);

    const drumGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.26 * S, 0.08 * S], [0.26 * S, 0.68 * S], [0.22 * S, 0.76 * S], [0, 0.76 * S]], 14);
    for (const sx of [-1, 1]) {
        const drum = makeMesh(`hab_scrubber_drum_${sx > 0 ? 'l' : 'r'}`, drumGeo, matMetal);
        drum.position.set(sx * 0.42 * S, baseY + 0.18 * S, rearUnitZ - 0.16 * S);
        animGroup.add(drum);
    }
    drumGeo.dispose();

    const rearDuctPts = [
        [0, baseY + 1.06 * S, rearUnitZ - 0.08 * S],
        [0, baseY + 1.44 * S, rearUnitZ - 0.12 * S],
        [0, baseY + 1.62 * S, -halfTentD + 0.08 * S]
    ];
    const rearDuct = makeMesh('hab_rear_exhaust_duct', makeTaperedTube(rearDuctPts, 0.13 * S, 10, 8), matAccent);
    animGroup.add(rearDuct);

    const rearLight = makeMesh('hab_rear_status_bar', makeRoundedBox(0.54 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    rearLight.position.set(0, baseY + 1.24 * S, rearUnitZ - 0.16 * S);
    animGroup.add(rearLight);

    const stakeGeo = makeLatheProfile([[0, 0], [L.rStake * 1.25, 0], [L.rStake, 0.16 * S], [L.rStake * 1.4, 0.22 * S], [0, 0.24 * S]], 10);
    const stakeX = Math.min(halfTentW + 0.46 * S, L.plinthW * 0.5 - 0.18 * S);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stZ = sz * 1.18 * S;
            const stake = makeMesh(`hab_anchor_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matMetal);
            stake.position.set(sx * stakeX, L.plinthH - 0.02 * S, stZ);
            animGroup.add(stake);
            makeStrutBetween(
                `hab_guyline_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (halfTentW * 0.90), baseY + 1.46 * S, stZ * 0.84],
                [sx * stakeX, L.plinthH + 0.16 * S, stZ],
                0.016 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    if (hasCommsAndSolar) {
        const solarX = -Math.min(halfTentW + 0.44 * S, L.plinthW * 0.5 - 0.26 * S);
        const solarZ = 0.24 * S;
        const solarBase = markNamedPart(makeMesh('hab_solar_pedestal', makeRoundedBox(0.38 * S, 0.22 * S, 0.38 * S, 0.04 * S, 1, 2.5), matTrim));
        solarBase.position.set(solarX, L.plinthH + 0.09 * S, solarZ);
        animGroup.add(solarBase);

        makeStrutBetween('hab_solar_mast', [solarX, L.plinthH + 0.16 * S, solarZ], [solarX - 0.08 * S, baseY + 1.62 * S, solarZ], 0.055 * S, matMetal, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('hab_solar_brace', [-(halfTentW * 0.96), baseY + 1.10 * S, solarZ], [solarX - 0.04 * S, baseY + 1.18 * S, solarZ], 0.032 * S, matMetal, { parent: animGroup, embed: 0.03 * S });

        const solarWing = markNamedPart(makeMesh('hab_solar_wing_frame', makeRoundedBox(0.10 * S, 1.06 * S, 1.72 * S, 0.03 * S, 2, 2.5), matMetal));
        solarWing.position.set(solarX - 0.14 * S, baseY + 1.68 * S, solarZ);
        solarWing.rotation.z = 0.42;
        const solarCells = makeMesh('hab_solar_cells', makeRoundedBox(0.06 * S, 0.94 * S, 1.58 * S, 0.015 * S, 1, 2.6), matSolar);
        solarCells.position.set(solarX - 0.175 * S, baseY + 1.70 * S, solarZ);
        solarCells.rotation.z = 0.42;
        animGroup.add(solarWing, solarCells);

        const rackX = Math.min(halfTentW + 0.38 * S, L.plinthW * 0.5 - 0.28 * S);
        const rackZ = -0.32 * S;
        const tankRack = markNamedPart(makeMesh('hab_o2_tank_rack', makeRoundedBox(0.46 * S, 0.24 * S, 0.98 * S, 0.04 * S, 2, 2.5), matTrim));
        tankRack.position.set(rackX, L.plinthH + 0.10 * S, rackZ);
        animGroup.add(tankRack);

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank, 0.92 * S],
            [L.rTank * 0.72, 1.08 * S], [L.rTank * 0.36, 1.14 * S],
            [L.rTank * 0.36, 1.24 * S], [0, 1.24 * S]
        ], 14);
        for (const [ti, dz] of [-0.24 * S, 0.24 * S].entries()) {
            const tank = makeMesh(`hab_o2_canister_${ti + 1}`, tankGeo, ti === 0 ? matAccent : matFabric);
            tank.position.set(rackX, L.plinthH + 0.18 * S, rackZ + dz);
            animGroup.add(tank);
        }
        tankGeo.dispose();

        const hosePts = [
            [rackX, L.plinthH + 1.32 * S, rackZ],
            [rackX - 0.18 * S, L.plinthH + 1.44 * S, rackZ],
            [halfTentW * 0.88, L.plinthH + 1.26 * S, rackZ]
        ];
        animGroup.add(makeMesh('hab_o2_supply_hose', makeTaperedTube(hosePts, 0.042 * S, 10, 8), matTrim));

        const dishX = 0.26 * S;
        const dishZ = -0.68 * S;
        const dishPed = makeMesh('hab_comms_pedestal', makeRoundedBox(0.30 * S, 0.28 * S, 0.30 * S, 0.04 * S, 1, 2.5), matTrim);
        dishPed.position.set(dishX, roofTopY + 0.16 * S, dishZ);
        const dishGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [L.rDish, 0.16 * S],
            [L.rDish * 0.94, 0.20 * S], [0.12 * S, 0.07 * S], [0, 0.06 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('hab_comms_dish', dishGeo, matFabric));
        dishMesh.position.set(dishX, roofTopY + 0.42 * S, dishZ);
        dishMesh.rotation.set(0.55, 0.35, -0.22);
        makeStrutBetween('hab_dish_neck', [dishX, roofTopY + 0.24 * S, dishZ], [dishX, roofTopY + 0.44 * S, dishZ], 0.042 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

        const beaconX = -0.24 * S;
        const beaconZ = -0.82 * S;
        makeStrutBetween('hab_beacon_mast', [beaconX, roofTopY + 0.06 * S, beaconZ], [beaconX, roofTopY + 0.72 * S, beaconZ], 0.026 * S, matMetal, { parent: animGroup, embed: 0.03 * S });
        const beaconBulb = markNamedPart(makeMesh('hab_nav_beacon', makeLatheProfile([[0, 0], [0.09 * S, 0.04 * S], [0.09 * S, 0.14 * S], [0, 0.18 * S]], 12), matGlow, false));
        beaconBulb.position.set(beaconX, roofTopY + 0.68 * S, beaconZ);
        animGroup.add(dishPed, dishMesh, beaconBulb);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, airlockFrontZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, baseY + 0.72 * S, rearUnitZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_hab_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(canopyMesh, { name: 'col_hab_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(airlockBody, { name: 'col_hab_airlock', type: 'box', parentNode: animGroup, layer: 'architecture' });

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