// Asset: war_factory_bay | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi RTS armored vehicle production hangar with sliding blast doors,
// overhead rollout gantry, asymmetric smokestack/annex wing, and rotating roof radar.

export const meta = {
    id: 'war_factory_bay',
    name: 'War Factory Bay',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'sliding_blast_doors', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['building', 'rts_base', 'war_factory', 'hangar', 'military', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'steel_cobalt', 'crimson_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 5.1, min: 4.4, max: 5.8, step: 0.35 },
        hasSmokestackAndCrane: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Bay',
            values: { colorway: 'olive_drab', accentColor: '', bayWidth: 5.1, hasSmokestackAndCrane: true, doorOpen: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Field Depot',
            values: { colorway: 'olive_drab', accentColor: '', bayWidth: 4.4, hasSmokestackAndCrane: false, doorOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Armor Foundry',
            values: { colorway: 'steel_cobalt', accentColor: '', bayWidth: 5.8, hasSmokestackAndCrane: true, doorOpen: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Red Alert',
            values: { colorway: 'crimson_iron', accentColor: '#FF9E2C', bayWidth: 5.45, hasSmokestackAndCrane: true, doorOpen: 0.65, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Streamlined Hangar',
            values: { colorway: 'steel_cobalt', accentColor: '#00E5FF', bayWidth: 5.45, hasSmokestackAndCrane: false, doorOpen: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_power_plant', 'rts_radar_array', 'rts_armored_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'steel_cobalt', 'crimson_iron'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 4.4, 5.8, 5.1);
    const hasSmokestackAndCrane = options.hasSmokestackAndCrane !== undefined ? Boolean(options.hasSmokestackAndCrane) : true;
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, hasSmokestackAndCrane, doorOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#5A6B52', trim: '#3D463B', concrete: '#787E86', steel: '#4A525C', hazard: '#E5A92E', glow: '#FF9E2C' },
        steel_cobalt: { armor: '#4B6482', trim: '#2E3B4E', concrete: '#7D8590', steel: '#5B6776', hazard: '#F0B429', glow: '#00E5FF' },
        crimson_iron: { armor: '#8B3A3F', trim: '#3B363A', concrete: '#72757C', steel: '#464C54', hazard: '#E8A830', glow: '#FF6B35' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasSmokestackAndCrane,
        doorOpen,
        plinthW: (hasSmokestackAndCrane ? bayWidth + 2.45 : bayWidth + 1.15) * S,
        plinthH: 0.28 * S,
        plinthD: 5.55 * S,
        hullW: bayWidth * S,
        hullH: 2.85 * S,
        hullD: 3.95 * S,
        hullTaper: 0.90,
        dadoH: 0.62 * S,
        bayW: Math.min(bayWidth * 0.62, 3.15) * S,
        bayH: 2.05 * S,
        bayD: 0.72 * S,
        bayRecess: 0.52 * S,
        roofThick: 0.34 * S,
        rampD: 0.86 * S
    });

    const matConcrete = makeMat('mat_wf_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_wf_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wf_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62
    });
    const matSteel = makeMat('mat_wf_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matHazard = makeMat('mat_wf_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.12
    });
    const matBayDark = makeMat('mat_wf_bay_dark', 'secondary_trim', {
        color: '#232830', roughness: 0.82, metalness: 0.14
    });
    const matGlow = makeMat('mat_wf_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_armor) matByName.mat_wf_armor.color.set(p.armor);
        if (matByName.mat_wf_trim) matByName.mat_wf_trim.color.set(p.trim);
        if (matByName.mat_wf_concrete) matByName.mat_wf_concrete.color.set(p.concrete);
        if (matByName.mat_wf_steel) matByName.mat_wf_steel.color.set(p.steel);
        if (matByName.mat_wf_hazard) matByName.mat_wf_hazard.color.set(p.hazard);
        if (matByName.mat_wf_beacon_glow) {
            matByName.mat_wf_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_wf_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_wf_beacon_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('factory_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const hullBaseY = L.plinthH - 0.02 * S;
    const hullZ = -0.32 * S;

    const mainHull = markNamedPart(makeMesh(
        'factory_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.09 * S, 2, 2.35, L.hullTaper)),
        matArmor
    ));
    mainHull.position.set(0, hullBaseY + L.hullH * 0.5, hullZ);
    animGroup.add(mainHull);

    const baseDado = makeMesh(
        'factory_base_dado',
        makeRoundedBox(L.hullW + 0.14 * S, L.dadoH, L.hullD + 0.14 * S, 0.05 * S, 2, 2.45),
        matConcrete
    );
    baseDado.position.set(0, hullBaseY + L.dadoH * 0.5, hullZ);
    animGroup.add(baseDado);

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.hullH * 0.92, 0.42 * S, 0.05 * S, 2, 2.45, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`factory_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttGeo, matTrim);
            butt.position.set(sx * (L.hullW * 0.48), hullBaseY + L.hullH * 0.46, hullZ + sz * (L.hullD * 0.46));
            animGroup.add(butt);
        }
    }
    buttGeo.dispose();

    const hullFrontZ = hullZ + L.hullD * 0.5;
    const bayCenterZ = hullFrontZ + 0.18 * S;
    const bayFrontZ = bayCenterZ + L.bayD * 0.5;
    const bayCenterY = hullBaseY + L.bayH * 0.5 + 0.04 * S;

    const bayAlcove = markNamedPart(makeMesh(
        'factory_bay_alcove',
        makeRecessedPanel(L.bayW + 0.36 * S, L.bayH + 0.24 * S, L.bayD, 0.18 * S, L.bayRecess, 0.03 * S),
        matTrim
    ));
    bayAlcove.position.set(0, bayCenterY, bayCenterZ);
    animGroup.add(bayAlcove);

    const bayFloorMat = makeMesh(
        'factory_bay_floor_plate',
        makeRoundedBox(L.bayW - 0.04 * S, 0.05 * S, L.bayRecess + 0.24 * S, 0.015 * S, 1, 2.5),
        matBayDark
    );
    bayFloorMat.position.set(0, hullBaseY + 0.035 * S, bayFrontZ - (L.bayRecess + 0.16 * S) * 0.5);
    animGroup.add(bayFloorMat);

    const railGeo = makeRoundedBox(0.11 * S, 0.055 * S, L.bayRecess + L.rampD + 0.38 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bay_track_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sgn * (L.bayW * 0.27), hullBaseY + 0.045 * S, bayFrontZ + 0.18 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const bayWorkLight = makeMesh(
        'factory_bay_work_light',
        makeRoundedBox(L.bayW * 0.72, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    bayWorkLight.position.set(0, hullBaseY + L.bayH - 0.12 * S, bayCenterZ - L.bayD * 0.5 + (L.bayD - L.bayRecess) + 0.07 * S);
    animGroup.add(bayWorkLight);

    const rampStartZ = bayFrontZ + 0.06 * S;
    const rampEndZ = Math.min(L.plinthD * 0.5 - 0.08 * S, rampStartZ + L.rampD);
    const actualRampD = Math.max(0.45 * S, rampEndZ - rampStartZ);
    const rampPts = [[0, 0], [actualRampD, 0], [actualRampD, 0.035 * S], [0, 0.12 * S]];
    const rampMesh = markNamedPart(makeMesh(
        'factory_rollout_ramp',
        makeBeveledExtrude(rampPts, L.bayW * 0.96, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S }),
        matConcrete
    ));
    rampMesh.position.set(0, L.plinthH - 0.01 * S, rampStartZ);
    animGroup.add(rampMesh);

    const curbGeo = makeRoundedBox(0.16 * S, 0.14 * S, actualRampD + 0.06 * S, 0.025 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`ramp_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matHazard);
        curb.position.set(sgn * (L.bayW * 0.5 + 0.06 * S), L.plinthH + 0.05 * S, rampStartZ + actualRampD * 0.5);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const leafW = L.bayW * 0.5 - 0.015 * S;
    const leafH = L.bayH - 0.04 * S;
    const leafD = 0.11 * S;
    const maxSlide = leafW * 0.84;
    const doorZ = bayFrontZ + 0.065 * S;
    const doorChevronMat = makeCanvasDecal('mat_wf_door_chevron', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 22, h);
            ctx2d.lineTo(i + 64, 0);
            ctx2d.lineTo(i + 42, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h * 0.62);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h * 0.62 - 28);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY 04', w * 0.5, h * 0.31, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25 });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const closedX = sgn * (leafW * 0.5 + 0.008 * S);
        const doorPivot = mountPivotAtLocal(`door_${side}_pivot`, animGroup, [closedX, bayCenterY, doorZ], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: sgn > 0 ? [0, maxSlide] : [-maxSlide, 0] },
            defaultOpenRatio: doorOpen
        });
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * maxSlide * doorOpen, 0, 0]
        });
        const leaf = markNamedPart(makeMesh(
            `blast_door_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, leafD, 0.024 * S, 2, 2.45)),
            matSteel
        ));
        doorOffset.add(leaf);

        for (const ry of [-0.46 * S, 0.42 * S]) {
            const rib = makeMesh(`blast_door_rib_${side}_${ry > 0 ? 'top' : 'bot'}`, makeRoundedBox(leafW * 0.88, 0.12 * S, 0.04 * S, 0.015 * S, 1, 2.5), matTrim);
            rib.position.set(0, ry, leafD * 0.5 + 0.014 * S);
            doorOffset.add(rib);
        }

        mountSurfaceDecal(`door_decal_${side}`, leaf, doorChevronMat, [leafW * 0.68, leafW * 0.68], {
            face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.006 * S, parent: doorOffset
        });
    }

    const gantryX = L.bayW * 0.5 + 0.34 * S;
    const gantryZ = bayFrontZ + 0.38 * S;
    const gantryH = L.bayH + 0.72 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, gantryH, 0.24 * S, 0.035 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const pil = markNamedPart(makeMesh(`gantry_pillar_${sgn > 0 ? 'l' : 'r'}`, pillarGeo, matTrim));
        pil.position.set(sgn * gantryX, L.plinthH + gantryH * 0.5 - 0.02 * S, gantryZ);
        animGroup.add(pil);

        makeStrutBetween(
            `gantry_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * gantryX, L.plinthH + gantryH * 0.74, gantryZ - 0.04 * S],
            [sgn * gantryX, L.plinthH + gantryH * 0.86, hullFrontZ - 0.04 * S],
            0.055 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );

        const beacon = makeMesh(`gantry_beacon_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.2), matGlow, false);
        beacon.position.set(sgn * gantryX, L.plinthH + gantryH + 0.08 * S, gantryZ);
        animGroup.add(beacon);

        const bollardX = Math.min(L.plinthW * 0.5 - 0.24 * S, gantryX + 0.16 * S);
        const bollardZ = Math.min(L.plinthD * 0.5 - 0.22 * S, gantryZ + 0.36 * S);
        const bollard = makeMesh(`front_bollard_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.44 * S, 0.16 * S, 0.035 * S, 2, 2.3), matHazard);
        bollard.position.set(sgn * bollardX, L.plinthH + 0.20 * S, bollardZ);
        animGroup.add(bollard);
    }
    pillarGeo.dispose();

    const gantryBeamY = L.plinthH + gantryH - 0.14 * S;
    const gantryBeam = markNamedPart(makeMesh(
        'gantry_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(gantryX * 2 + 0.32 * S, 0.28 * S, 0.32 * S, 0.04 * S, 2, 2.4)),
        matHazard
    ));
    gantryBeam.position.set(0, gantryBeamY, gantryZ);
    animGroup.add(gantryBeam);

    const hoistTrolley = makeMesh('gantry_hoist_trolley', makeRoundedBox(0.56 * S, 0.22 * S, 0.38 * S, 0.03 * S, 2, 2.4), matSteel);
    hoistTrolley.position.set(0.32 * S, gantryBeamY - 0.21 * S, gantryZ);
    animGroup.add(hoistTrolley);

    const headerSignMat = makeCanvasDecal('mat_wf_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WAR FACTORY // 04', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.24 });

    const headerBacking = makeMesh('factory_header_plate', makeRoundedBox(L.bayW * 0.78, 0.42 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    headerBacking.position.set(0, hullBaseY + L.bayH + 0.36 * S, bayFrontZ - 0.02 * S);
    animGroup.add(headerBacking);
    mountSurfaceDecal('factory_header_decal', headerBacking, headerSignMat, [L.bayW * 0.74, 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const roofBaseY = hullBaseY + L.hullH - 0.04 * S;
    const roofW = L.hullW * L.hullTaper + 0.24 * S;
    const roofD = L.hullD * L.hullTaper + 0.24 * S;
    const roofCap = markNamedPart(makeMesh(
        'factory_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(roofW, L.roofThick, roofD, 0.08 * S, 2, 2.35, 0.92)),
        matArmor
    ));
    roofCap.position.set(0, roofBaseY + L.roofThick * 0.5, hullZ);
    animGroup.add(roofCap);

    const roofTopY = roofBaseY + L.roofThick;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofW * 0.94, 0.20 * S, 0.28 * S, 0.04 * S, 2, 2.4));
    for (const [ri, rz] of [[1, -roofD * 0.34], [2, 0], [3, roofD * 0.34]]) {
        const rib = makeMesh(`factory_roof_rib_${ri}`, ribGeo, matTrim);
        rib.position.set(0, roofTopY + 0.08 * S, hullZ + rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const roofVent = makeMesh(
        'factory_roof_vent',
        makeRecessedPanel(1.36 * S, 0.24 * S, 1.08 * S, 0.14 * S, 0.14 * S, 0.025 * S, { upAxis: '+y' }),
        matSteel
    );
    roofVent.position.set(-roofW * 0.18, roofTopY + 0.10 * S, hullZ - roofD * 0.17);
    animGroup.add(roofVent);

    const roofPadMat = makeCanvasDecal('mat_wf_roof_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2C333D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 26;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 180px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('W', w * 0.5, h * 0.53, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.20 });

    const roofPadPlate = makeMesh('factory_roof_insignia_pad', makeRoundedBox(1.24 * S, 0.06 * S, 1.24 * S, 0.02 * S, 1, 2.5), matTrim);
    roofPadPlate.position.set(roofW * 0.20, roofTopY + 0.02 * S, hullZ + roofD * 0.17);
    animGroup.add(roofPadPlate);
    mountSurfaceDecal('factory_roof_insignia_decal', roofPadPlate, roofPadMat, [1.06 * S, 1.06 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const hullRearZ = hullZ - L.hullD * 0.5;
    const rearHatch = makeMesh(
        'factory_rear_hatch',
        makeRecessedPanel(1.18 * S, 1.42 * S, 0.28 * S, 0.12 * S, 0.16 * S, 0.025 * S, { upAxis: '-z' }),
        matSteel
    );
    rearHatch.position.set(0.75 * S, hullBaseY + 0.92 * S, hullRearZ - 0.04 * S);
    animGroup.add(rearHatch);

    const radGeo = makeRoundedBox(0.56 * S, 1.18 * S, 0.24 * S, 0.03 * S, 2, 2.4);
    for (const [fi, fx] of [[1, -0.78 * S], [2, -1.48 * S]]) {
        const rad = makeMesh(`factory_rear_radiator_${fi}`, radGeo, matTrim);
        rad.position.set(fx, hullBaseY + 1.22 * S, hullRearZ - 0.06 * S);
        animGroup.add(rad);
    }
    radGeo.dispose();

    const rearPipe = makeMesh(
        'factory_rear_conduit',
        makeTaperedTube(
            [
                [-1.12 * S, hullBaseY + 1.88 * S, hullRearZ - 0.04 * S],
                [-1.12 * S, hullBaseY + 2.28 * S, hullRearZ - 0.24 * S],
                [0.45 * S, hullBaseY + 2.28 * S, hullRearZ - 0.24 * S],
                [0.45 * S, hullBaseY + 1.86 * S, hullRearZ - 0.02 * S]
            ],
            0.095 * S, 18, 10
        ),
        matSteel
    );
    animGroup.add(rearPipe);

    const rearStatusLed = makeMesh('factory_rear_status_led', makeRoundedBox(0.32 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.4), matGlow, false);
    rearStatusLed.position.set(0.75 * S, hullBaseY + 1.78 * S, hullRearZ - 0.12 * S);
    animGroup.add(rearStatusLed);

    let stackTopPos = null;
    if (hasSmokestackAndCrane) {
        const stackX = L.hullW * 0.5 + 0.56 * S;
        const stackZ = hullZ - 0.52 * S;
        const stackBase = makeMesh('factory_stack_base', makeRoundedBox(1.06 * S, 0.96 * S, 1.06 * S, 0.06 * S, 2, 2.4), matConcrete);
        stackBase.position.set(stackX, hullBaseY + 0.48 * S, stackZ);
        animGroup.add(stackBase);

        const stackH = 3.55 * S;
        const stackGeo = makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.40 * S, 0.35 * S], [0.34 * S, 1.45 * S],
            [0.37 * S, 1.55 * S], [0.32 * S, 1.65 * S], [0.27 * S, stackH - 0.24 * S],
            [0.34 * S, stackH - 0.12 * S], [0.34 * S, stackH], [0, stackH]
        ], 16);
        const stackMesh = markNamedPart(makeMesh('factory_smokestack', stackGeo, matSteel));
        stackMesh.position.set(stackX, hullBaseY + 0.90 * S, stackZ);
        animGroup.add(stackMesh);

        const stackBand = makeMesh('factory_stack_band', makeRoundedBox(0.68 * S, 0.24 * S, 0.68 * S, 0.06 * S, 2, 2.2), matHazard);
        stackBand.position.set(stackX, hullBaseY + 0.90 * S + stackH - 0.42 * S, stackZ);
        animGroup.add(stackBand);

        const coolantPipe = makeMesh(
            'factory_coolant_pipe',
            makeTaperedTube(
                [
                    [L.hullW * 0.46, hullBaseY + 1.95 * S, stackZ + 0.48 * S],
                    [stackX, hullBaseY + 1.95 * S, stackZ + 0.48 * S],
                    [stackX, hullBaseY + 1.55 * S, stackZ + 0.14 * S]
                ],
                0.11 * S, 14, 10
            ),
            matSteel
        );
        animGroup.add(coolantPipe);
        stackTopPos = [stackX, hullBaseY + 0.90 * S + stackH + 0.08 * S, stackZ];

        const annexW = 1.12 * S;
        const annexH = 1.68 * S;
        const annexD = 2.45 * S;
        const annexX = -(L.hullW * 0.5 + annexW * 0.42);
        const annexMesh = markNamedPart(makeMesh(
            'factory_side_annex',
            bakeConvexEdgeHighlight(makeRoundedBox(annexW, annexH, annexD, 0.07 * S, 2, 2.35, 0.93)),
            matArmor
        ));
        annexMesh.position.set(annexX, hullBaseY + annexH * 0.5, hullZ + 0.12 * S);
        animGroup.add(annexMesh);

        const annexCap = makeMesh('factory_annex_cap', makeRoundedBox(annexW + 0.10 * S, 0.16 * S, annexD + 0.10 * S, 0.04 * S, 2, 2.4), matTrim);
        annexCap.position.set(annexX, hullBaseY + annexH + 0.05 * S, hullZ + 0.12 * S);
        animGroup.add(annexCap);

        const annexVent = makeMesh(
            'factory_annex_vent',
            makeRecessedPanel(0.20 * S, 0.72 * S, 1.38 * S, 0.09 * S, 0.10 * S, 0.02 * S, { upAxis: '-x' }),
            matSteel
        );
        annexVent.position.set(annexX - annexW * 0.46, hullBaseY + 0.94 * S, hullZ + 0.12 * S);
        animGroup.add(annexVent);

        const rDrum = 0.21 * S;
        const drumGeo = makeLatheProfile([
            [0, 0], [rDrum, 0], [rDrum, 0.18 * S], [rDrum * 1.07, 0.22 * S],
            [rDrum, 0.26 * S], [rDrum, 0.44 * S], [rDrum * 1.07, 0.48 * S],
            [rDrum, 0.52 * S], [rDrum, 0.68 * S], [0, 0.68 * S]
        ], 12);
        for (const [di, dz] of [[1, 0.52 * S], [2, 1.02 * S]]) {
            const drum = makeMesh(`factory_fuel_drum_${di}`, drumGeo, di === 1 ? matHazard : matSteel);
            const dx = Math.max(-(L.plinthW * 0.5 - rDrum - 0.10 * S), stackX - 0.08 * S);
            drum.position.set(dx, L.plinthH - 0.01 * S, hullZ + dz);
            animGroup.add(drum);
        }
        drumGeo.dispose();

        const radarX = -roofW * 0.22;
        const radarZ = hullZ + roofD * 0.18;
        const radarPed = makeMesh('factory_radar_pedestal', makeRoundedBox(0.56 * S, 0.46 * S, 0.56 * S, 0.06 * S, 2, 2.35, 0.84), matTrim);
        radarPed.position.set(radarX, roofTopY + 0.21 * S, radarZ);
        animGroup.add(radarPed);

        const radarPivot = mountPivotAtLocal('radar_yaw_pivot', animGroup, [radarX, roofTopY + 0.48 * S, radarZ], {
            role: 'radar_spin',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'y' }
        });
        const radarMast = makeMesh('radar_mast', makeRoundedBox(0.18 * S, 0.44 * S, 0.18 * S, 0.03 * S, 1, 2.4), matSteel);
        radarMast.position.set(0, 0.20 * S, 0);
        radarPivot.add(radarMast);

        const rDish = 0.56 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [rDish * 0.22, 0.02 * S], [rDish * 0.65, 0.11 * S], [rDish, 0.26 * S],
            [rDish * 0.96, 0.30 * S], [rDish * 0.60, 0.17 * S], [0, 0.09 * S]
        ], 16);
        const radarDish = markNamedPart(makeMesh('radar_dish', dishGeo, matSteel));
        radarDish.position.set(0, 0.46 * S, 0.06 * S);
        radarDish.rotation.x = Math.PI * 0.36;
        radarPivot.add(radarDish);

        const radarHorn = makeMesh('radar_feed_horn', makeRoundedBox(0.10 * S, 0.10 * S, 0.28 * S, 0.02 * S, 1, 2.3), matGlow, false);
        radarHorn.position.set(0, 0.56 * S, 0.26 * S);
        radarHorn.rotation.x = -0.32;
        radarPivot.add(radarHorn);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, rampEndZ + 0.12 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [roofW * 0.20, roofTopY + 0.06 * S, hullZ + roofD * 0.17], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (stackTopPos) {
        addSocket('vfx_exhaust', animGroup, stackTopPos, [0, 0, 0], {
            accepts: ['vfx_thruster', 'vfx_status']
        });
    }

    addAutoCollider([plinth, mainHull, roofCap], { name: 'col_factory_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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