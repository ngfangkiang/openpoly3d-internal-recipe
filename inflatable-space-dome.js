// Asset: inflatable_space_dome | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Pressurized vinyl-chibi lunar/Martian inflatable habitat dome with airlock, ribs, ECLSS, comms & solar array.

export const meta = {
    id: 'inflatable_space_dome',
    name: 'Inflatable Space Dome',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'space', 'dome', 'habitat', 'inflatable', 'scifi', 'colony', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 2.35, min: 2.0, max: 2.7, step: 0.1 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasCommsAndSolar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Colony Dome', values: { colorway: 'lunar_white', accentColor: '', domeRadius: 2.35, ribCount: 8, hasCommsAndSolar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Pod', values: { colorway: 'lunar_white', accentColor: '', domeRadius: 2.0, ribCount: 6, hasCommsAndSolar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mars Habitat', values: { colorway: 'mars_ochre', accentColor: '', domeRadius: 2.7, ribCount: 10, hasCommsAndSolar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Orbital Outpost', values: { colorway: 'orbital_navy', accentColor: '#00E5FF', domeRadius: 2.45, ribCount: 8, hasCommsAndSolar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Shelter', values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', domeRadius: 2.55, ribCount: 6, hasCommsAndSolar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_rover_scout', 'solar_relay_tower', 'eva_astronaut_chibi', 'pressurized_airlock_corridor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_navy'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 2.0, 2.7, 2.35);
    const ribCount = clampInt(options.ribCount, 6, 10, 8);
    const hasCommsAndSolar = options.hasCommsAndSolar !== undefined ? Boolean(options.hasCommsAndSolar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, ribCount, hasCommsAndSolar, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: {
            shell: '#EDF1F6', rib: '#D6DEE8', trim: '#D96B27', metal: '#788494',
            darkMetal: '#39414C', regolith: '#7E848E', solar: '#1E4C8C', glow: '#00E5FF', beacon: '#FF9E2C'
        },
        mars_ochre: {
            shell: '#EFE3D2', rib: '#DECBB4', trim: '#C84B31', metal: '#6E747E',
            darkMetal: '#3A3D42', regolith: '#9E6146', solar: '#1B4B7A', glow: '#FF9E2C', beacon: '#FF5722'
        },
        orbital_navy: {
            shell: '#CFD8E4', rib: '#B2C0D2', trim: '#2F6FD6', metal: '#5E6B7C',
            darkMetal: '#2B323E', regolith: '#565E6B', solar: '#193D75', glow: '#00E5FF', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDome = domeRadius * S;
    const L = strictLayout({
        S,
        rDome,
        domeH: domeRadius * 0.94 * S,
        rPlinth: rDome + 1.75 * S,
        plinthH: 0.26 * S,
        collarH: 0.42 * S,
        rCollar: rDome + 0.14 * S,
        rOculus: 0.72 * S,
        airlockW: 1.56 * S,
        airlockH: 1.88 * S,
        airlockD: 1.48 * S,
        ribCount,
        hasCommsAndSolar
    });

    const matRegolith = makeMat('mat_dome_regolith', 'stone_mineral', { color: pal.regolith, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matShell = makeMat('mat_dome_shell', 'primary_surface', { color: pal.shell, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold' });
    const matRib = makeMat('mat_dome_rib', 'secondary_trim', { color: pal.rib, roughness: 0.44, metalness: 0.06, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_dome_trim', 'cloth_accent', { color: pal.trim, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_dome_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines' });
    const matDarkMetal = makeMat('mat_dome_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matGlass = makeMat('mat_dome_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false });
    const matGlow = makeMat('mat_dome_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_dome_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.42, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_regolith) matByName.mat_dome_regolith.color.set(p.regolith);
        if (matByName.mat_dome_shell) matByName.mat_dome_shell.color.set(p.shell);
        if (matByName.mat_dome_rib) matByName.mat_dome_rib.color.set(p.rib);
        if (matByName.mat_dome_trim) matByName.mat_dome_trim.color.set(p.trim);
        if (matByName.mat_dome_metal) matByName.mat_dome_metal.color.set(p.metal);
        if (matByName.mat_dome_dark_metal) matByName.mat_dome_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_dome_glow) {
            matByName.mat_dome_glow.color.set(g);
            setDayEmissive(matByName.mat_dome_glow, g, 0.28);
            setNightEmissive(matByName.mat_dome_glow, g, 1.55);
        }
        if (matByName.mat_dome_beacon) {
            matByName.mat_dome_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_dome_beacon, p.beacon, 0.42);
            setNightEmissive(matByName.mat_dome_beacon, p.beacon, 1.75);
        }
    });

    // 1. Regolith Foundation Plinth & Anchor Collar
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.55],
        [L.rPlinth - 0.14 * S, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('dome_regolith_pad', makeLatheProfile(plinthPts, 24), matRegolith));
    animGroup.add(plinth);

    const collarBaseY = L.plinthH - 0.03 * S;
    const collarPts = [
        [0, collarBaseY],
        [L.rCollar + 0.08 * S, collarBaseY],
        [L.rCollar + 0.08 * S, collarBaseY + L.collarH * 0.42],
        [L.rCollar, collarBaseY + L.collarH * 0.65],
        [L.rCollar - 0.04 * S, collarBaseY + L.collarH],
        [0, collarBaseY + L.collarH]
    ];
    const anchorRing = markNamedPart(makeMesh('dome_anchor_ring', makeLatheProfile(collarPts, 28), matDarkMetal));
    animGroup.add(anchorRing);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.54 * S, 0.05 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.58 * S, 0.10 * S, 0.66 * S, 0.03 * S, 1, 2.5);
    for (let fi = 0; fi < 4; fi++) {
        const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
        const rFoot = L.rCollar + 0.22 * S;
        const fx = Math.sin(ang) * rFoot;
        const fz = Math.cos(ang) * rFoot;
        const foot = makeMesh(`dome_anchor_foot_${fi + 1}`, footGeo, matMetal);
        foot.position.set(fx, collarBaseY + 0.17 * S, fz);
        foot.rotation.y = ang;
        const pad = makeMesh(`dome_anchor_pad_${fi + 1}`, padGeo, matDarkMetal);
        pad.position.set(fx, collarBaseY + 0.05 * S, fz);
        pad.rotation.y = ang;
        animGroup.add(foot, pad);
    }
    footGeo.dispose();
    padGeo.dispose();

    // 2. Primary Pressurized Inflatable Dome Shell & Quilted Ribs
    const domeBaseY = collarBaseY + L.collarH - 0.06 * S;
    const evalDomeProfile = (t) => {
        const theta = t * Math.PI * 0.485;
        const bulge = Math.sin(t * Math.PI) * 0.09 * L.rDome;
        const r = Math.max(L.rOculus * 0.88, Math.cos(theta) * L.rDome + bulge);
        const y = domeBaseY + Math.sin(theta) * L.domeH;
        return [r, y];
    };

    const domePts = [[0, domeBaseY]];
    const domeSteps = 18;
    for (let i = 0; i <= domeSteps; i++) {
        domePts.push(evalDomeProfile(i / domeSteps));
    }
    domePts.push([0, domeBaseY + L.domeH]);
    const domeShell = markNamedPart(makeMesh('dome_inflatable_shell', makeLatheProfile(domePts, 32), matShell));
    animGroup.add(domeShell);

    // Equatorial orange/accent tension belt
    const [rEq0, yEq0] = evalDomeProfile(0.14);
    const [rEq1, yEq1] = evalDomeProfile(0.24);
    const beltPts = [
        [rEq0 - 0.04 * S, yEq0],
        [rEq0 + 0.045 * S, yEq0 + 0.02 * S],
        [rEq1 + 0.045 * S, yEq1 - 0.02 * S],
        [rEq1 - 0.04 * S, yEq1]
    ];
    const equatorBelt = markNamedPart(makeMesh('dome_equator_band', makeLatheProfile(beltPts, 32), matTrim));
    animGroup.add(equatorBelt);

    // Pressurized arched restraint ribs
    for (let ri = 0; ri < L.ribCount; ri++) {
        const ang = ((ri + 0.5) / L.ribCount) * Math.PI * 2;
        const ribPts = [];
        const ribRadii = [];
        const segs = 12;
        for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            const [rSurf, ySurf] = evalDomeProfile(t * 0.96);
            const rPos = rSurf + 0.02 * S;
            ribPts.push([Math.sin(ang) * rPos, ySurf, Math.cos(ang) * rPos]);
            ribRadii.push((0.095 - 0.032 * t) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 16, 8, { profile: 'round', capEnds: true });
        const ribMesh = makeMesh(`dome_pressurized_rib_${ri + 1}`, ribGeo, matRib);
        animGroup.add(ribMesh);
    }

    // 3. Top Crown Skylight Oculus & Strobe Beacon
    const crownY = domeBaseY + L.domeH - 0.04 * S;
    const crownRingPts = [
        [0, crownY - 0.08 * S],
        [L.rOculus + 0.12 * S, crownY - 0.08 * S],
        [L.rOculus + 0.14 * S, crownY + 0.10 * S],
        [L.rOculus + 0.04 * S, crownY + 0.20 * S],
        [L.rOculus - 0.06 * S, crownY + 0.18 * S],
        [0, crownY + 0.12 * S]
    ];
    const crownRing = markNamedPart(makeMesh('dome_crown_ring', makeLatheProfile(crownRingPts, 24), matMetal));
    animGroup.add(crownRing);

    const oculusGlowPts = [
        [0, crownY + 0.10 * S],
        [L.rOculus - 0.05 * S, crownY + 0.12 * S],
        [L.rOculus * 0.65, crownY + 0.24 * S],
        [0, crownY + 0.28 * S]
    ];
    const crownGlow = makeMesh('dome_crown_glow_core', makeLatheProfile(oculusGlowPts, 20), matGlow, false);
    animGroup.add(crownGlow);

    const oculusGlassPts = [
        [0, crownY + 0.14 * S],
        [L.rOculus, crownY + 0.16 * S],
        [L.rOculus * 0.72, crownY + 0.34 * S],
        [0, crownY + 0.40 * S]
    ];
    const crownGlass = markNamedPart(makeMesh('dome_crown_skylight', makeLatheProfile(oculusGlassPts, 20), matGlass, false));
    animGroup.add(crownGlass);

    const crownBeaconBase = makeMesh('dome_crown_beacon_base', makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5), matDarkMetal);
    crownBeaconBase.position.set(L.rOculus * 0.72, crownY + 0.24 * S, -L.rOculus * 0.42);
    const crownBeacon = makeMesh('dome_crown_beacon', new THREE.SphereGeometry(0.085 * S, 10, 8), matBeacon, false);
    crownBeacon.position.set(L.rOculus * 0.72, crownY + 0.36 * S, -L.rOculus * 0.42);
    animGroup.add(crownBeaconBase, crownBeacon);

    // 4. Front Pressurized Airlock Vestibule (+Z)
    const airlockCenterZ = L.rDome + 0.16 * S;
    const airlockBaseY = L.plinthH - 0.02 * S;
    const airlockTunnel = markNamedPart(makeMesh('airlock_tunnel_body', bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW, L.airlockH, L.airlockD, 0.16 * S, 2, 2.4, 0.94)), matMetal));
    airlockTunnel.position.set(0, airlockBaseY + L.airlockH * 0.5, airlockCenterZ);
    animGroup.add(airlockTunnel);

    for (let bi = 0; bi < 2; bi++) {
        const bellows = makeMesh(`airlock_bellows_${bi + 1}`, makeRoundedBox(L.airlockW + (0.14 - bi * 0.04) * S, L.airlockH + (0.12 - bi * 0.04) * S, 0.18 * S, 0.08 * S, 2, 2.3), matDarkMetal);
        bellows.position.set(0, airlockBaseY + L.airlockH * 0.5, L.rDome - 0.06 * S + bi * 0.22 * S);
        animGroup.add(bellows);
    }

    const airlockFrontZ = airlockCenterZ + L.airlockD * 0.5;
    const hatchFrame = markNamedPart(makeMesh('airlock_hatch_frame', makeRecessedPanel(1.12 * S, 1.46 * S, 0.28 * S, 0.11 * S, 0.20 * S, 0.024 * S), matDarkMetal));
    hatchFrame.position.set(0, airlockBaseY + 0.78 * S, airlockFrontZ + 0.08 * S);
    animGroup.add(hatchFrame);

    const hatchLeaf = makeMesh('airlock_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 1.18 * S, 0.08 * S, 0.04 * S, 2, 2.5)), matShell);
    hatchLeaf.position.set(0, airlockBaseY + 0.78 * S, airlockFrontZ + 0.07 * S);
    animGroup.add(hatchLeaf);

    const portholeRingPts = [
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.07 * S], [0.16 * S, 0.09 * S], [0, 0.07 * S]
    ];
    const doorPortRing = makeMesh('airlock_porthole_ring', makeLatheProfile(portholeRingPts, 16), matTrim);
    doorPortRing.rotation.x = Math.PI * 0.5;
    doorPortRing.position.set(0, airlockBaseY + 0.96 * S, airlockFrontZ + 0.09 * S);
    const doorPortGlow = makeMesh('airlock_porthole_glow', new THREE.CylinderGeometry(0.145 * S, 0.145 * S, 0.04 * S, 14), matGlow, false);
    doorPortGlow.rotation.x = Math.PI * 0.5;
    doorPortGlow.position.set(0, airlockBaseY + 0.96 * S, airlockFrontZ + 0.135 * S);
    animGroup.add(doorPortRing, doorPortGlow);

    const handleBar = makeMesh('airlock_handle_bar', makeRoundedBox(0.24 * S, 0.06 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    handleBar.position.set(0.22 * S, airlockBaseY + 0.64 * S, airlockFrontZ + 0.14 * S);
    animGroup.add(handleBar);

    for (const sgn of [-1, 1]) {
        const lampHousing = makeMesh(`airlock_lamp_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.24 * S, 0.12 * S, 0.03 * S, 1, 2.5), matDarkMetal);
        lampHousing.position.set(sgn * 0.66 * S, airlockBaseY + 1.32 * S, airlockFrontZ + 0.04 * S);
        const lampBulb = makeMesh(`airlock_lamp_bulb_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lampBulb.position.set(sgn * 0.66 * S, airlockBaseY + 1.32 * S, airlockFrontZ + 0.09 * S);
        animGroup.add(lampHousing, lampBulb);
    }

    // Airlock Boarding Ramp & Handrails (clamped inside plinth)
    const rampZ = airlockFrontZ + 0.42 * S;
    const ramp = markNamedPart(makeMesh('airlock_boarding_ramp', makeRoundedBox(1.16 * S, 0.12 * S, 0.68 * S, 0.03 * S, 1, 2.5), matMetal));
    ramp.position.set(0, L.plinthH + 0.04 * S, rampZ);
    ramp.rotation.x = 0.14;
    animGroup.add(ramp);

    for (const sgn of [-1, 1]) {
        const rx = sgn * 0.54 * S;
        makeStrutBetween(`ramp_post_${sgn > 0 ? 'l' : 'r'}`, [rx, L.plinthH - 0.01 * S, rampZ + 0.24 * S], [rx, L.plinthH + 0.56 * S, rampZ + 0.24 * S], 0.028 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`ramp_rail_${sgn > 0 ? 'l' : 'r'}`, [rx, L.plinthH + 0.68 * S, airlockFrontZ + 0.06 * S], [rx, L.plinthH + 0.54 * S, rampZ + 0.24 * S], 0.026 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    }

    // 512px Mission Identification Decal on Airlock Forehead
    const matAirlockSign = makeCanvasDecal('mat_airlock_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(14, 14, w - 28, 22);
        ctx2d.fillRect(14, h - 36, w - 28, 22);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HAB-01', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('airlock_id_sign', airlockTunnel, matAirlockSign, [0.84 * S, 0.28 * S], { face: '+z', offsetUV: [0, 0.72 * S], surfaceOffset: 0.008 * S, parent: animGroup });

    // 5. Side & Rear Armored Viewport Pods (360-degree detail)
    const [rVp, yVp] = evalDomeProfile(0.36);
    const [rVpLo, yVpLo] = evalDomeProfile(0.31);
    const [rVpHi, yVpHi] = evalDomeProfile(0.41);
    const vpTiltX = Math.atan2(yVpHi - yVpLo, rVpLo - rVpHi) - Math.PI * 0.5;
    const vpCollarPts = [
        [0, -0.20 * S], [0.44 * S, -0.20 * S], [0.42 * S, 0.06 * S], [0.34 * S, 0.12 * S], [0, 0.10 * S]
    ];
    const vpCollarGeo = makeLatheProfile(vpCollarPts, 18);
    const vpGlowGeo = new THREE.CylinderGeometry(0.28 * S, 0.28 * S, 0.05 * S, 16);
    const vpAngles = [
        ['l', Math.PI * 0.5],
        ['r', -Math.PI * 0.5],
        ['back', Math.PI]
    ];
    for (const [vTag, vAng] of vpAngles) {
        const vx = Math.sin(vAng) * rVp;
        const vz = Math.cos(vAng) * rVp;
        const podCollar = makeMesh(`dome_viewport_collar_${vTag}`, vpCollarGeo, matMetal);
        podCollar.position.set(vx, yVp, vz);
        podCollar.rotation.y = vAng;
        podCollar.rotateX(Math.PI * 0.5 - vpTiltX);
        const podGlow = makeMesh(`dome_viewport_glow_${vTag}`, vpGlowGeo, matGlow, false);
        podGlow.position.set(vx + Math.sin(vAng) * 0.10 * S, yVp + Math.sin(vpTiltX) * 0.10 * S, vz + Math.cos(vAng) * 0.10 * S);
        podGlow.rotation.y = vAng;
        podGlow.rotateX(Math.PI * 0.5 - vpTiltX);
        animGroup.add(podCollar, podGlow);
    }
    vpCollarGeo.dispose();
    vpGlowGeo.dispose();

    // 6. Rear Life-Support (ECLSS) Manifold & Cryogenic O2 Tanks (-Z)
    const eclssZ = -(L.rDome + 0.18 * S);
    const eclssH = 1.18 * S;
    const eclss = markNamedPart(makeMesh('dome_eclss_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, eclssH, 0.92 * S, 0.09 * S, 2, 2.5)), matDarkMetal));
    eclss.position.set(0, L.plinthH + eclssH * 0.5 - 0.02 * S, eclssZ);
    animGroup.add(eclss);

    const eclssLouver = makeMesh('dome_eclss_louver', makeRecessedPanel(0.96 * S, 0.64 * S, 0.16 * S, 0.08 * S, 0.10 * S, 0.02 * S, { face: '-z' }), matMetal);
    eclssLouver.position.set(0, L.plinthH + 0.62 * S, eclssZ - 0.44 * S);
    animGroup.add(eclssLouver);

    const tankPts = [
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.12 * S], [0.24 * S, 0.88 * S],
        [0.18 * S, 1.04 * S], [0.08 * S, 1.10 * S], [0, 1.12 * S]
    ];
    const tankGeo = makeLatheProfile(tankPts, 16);
    for (const sgn of [-1, 1]) {
        const tx = sgn * 0.92 * S;
        const tz = eclssZ + 0.06 * S;
        const tank = makeMesh(`eclss_o2_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matShell);
        tank.position.set(tx, L.plinthH - 0.02 * S, tz);
        const strap = makeMesh(`eclss_tank_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.52 * S, 0.10 * S, 0.52 * S, 0.03 * S, 1, 2.5), matTrim);
        strap.position.set(tx, L.plinthH + 0.52 * S, tz);
        animGroup.add(tank, strap);
        const hoseGeo = makeTaperedTube([
            [tx, L.plinthH + 1.04 * S, tz],
            [tx * 0.82, L.plinthH + 1.24 * S, tz + 0.16 * S],
            [tx * 0.62, L.plinthH + 0.96 * S, eclssZ + 0.42 * S]
        ], [0.048 * S, 0.045 * S, 0.048 * S], 10, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`eclss_umbilical_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matDarkMetal));
    }
    tankGeo.dispose();

    // 7. Hero Asymmetric Comms Mast & Angled Solar Array (Structure Knob)
    if (L.hasCommsAndSolar) {
        // Left-rear (+X, -Z) Comms Telemetry Mast & Dish
        const mastX = L.rDome * 0.86 + 0.34 * S;
        const mastZ = -(L.rDome * 0.58 + 0.18 * S);
        const mastH = L.domeH + 1.15 * S;
        const mastBase = markNamedPart(makeMesh('comms_mast_base', makeRoundedBox(0.54 * S, 0.38 * S, 0.54 * S, 0.06 * S, 2, 2.5), matDarkMetal));
        mastBase.position.set(mastX, L.plinthH + 0.17 * S, mastZ);
        animGroup.add(mastBase);

        makeStrutBetween('comms_mast_pole', [mastX, L.plinthH + 0.30 * S, mastZ], [mastX, L.plinthH + mastH, mastZ], [0.075 * S, 0.045 * S], matMetal, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('comms_guy_strut_a', [mastX - 0.42 * S, collarBaseY + 0.24 * S, mastZ + 0.28 * S], [mastX, L.plinthH + mastH * 0.52, mastZ], 0.024 * S, matDarkMetal, { parent: animGroup, embed: 0.02 * S });

        const dishPts = [
            [0, 0], [0.16 * S, 0.02 * S], [0.42 * S, 0.10 * S], [0.62 * S, 0.24 * S],
            [0.58 * S, 0.27 * S], [0.38 * S, 0.14 * S], [0, 0.06 * S]
        ];
        const commsDish = markNamedPart(makeMesh('comms_parabolic_dish', makeLatheProfile(dishPts, 20), matShell));
        commsDish.position.set(mastX, L.plinthH + mastH - 0.36 * S, mastZ);
        commsDish.rotation.set(0.68, 0.55, 0);
        animGroup.add(commsDish);

        const feedHorn = makeMesh('comms_feed_horn', makeRoundedBox(0.10 * S, 0.26 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTrim);
        feedHorn.position.set(mastX + 0.10 * S, L.plinthH + mastH - 0.14 * S, mastZ + 0.14 * S);
        feedHorn.rotation.set(0.68, 0.55, 0);
        const mastBeacon = makeMesh('comms_mast_beacon', new THREE.SphereGeometry(0.08 * S, 10, 8), matBeacon, false);
        mastBeacon.position.set(mastX, L.plinthH + mastH + 0.05 * S, mastZ);
        animGroup.add(feedHorn, mastBeacon);

        // Right-front (-X, +Z) Deployed Solar Wing Array
        const solX = -(L.rDome * 0.84 + 0.44 * S);
        const solZ = L.rDome * 0.52 + 0.12 * S;
        const solBase = markNamedPart(makeMesh('solar_array_pedestal', makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.06 * S, 2, 2.5), matDarkMetal));
        solBase.position.set(solX, L.plinthH + 0.20 * S, solZ);
        animGroup.add(solBase);

        makeStrutBetween('solar_array_stanchion', [solX, L.plinthH + 0.36 * S, solZ], [solX, L.plinthH + 1.18 * S, solZ], 0.065 * S, matMetal, { parent: animGroup, embed: 0.03 * S });

        const solFrame = markNamedPart(makeMesh('solar_wing_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.09 * S, 0.96 * S, 0.03 * S, 2, 2.5)), matMetal));
        solFrame.position.set(solX, L.plinthH + 1.24 * S, solZ);
        solFrame.rotation.set(0.42, -0.45, 0);
        animGroup.add(solFrame);

        const matSolarGrid = makeCanvasDecal('mat_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.solar;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#9EC5F8';
            ctx2d.lineWidth = 4;
            for (let gx = 1; gx < 6; gx++) {
                ctx2d.beginPath(); ctx2d.moveTo((w / 6) * gx, 0); ctx2d.lineTo((w / 6) * gx, h); ctx2d.stroke();
            }
            for (let gy = 1; gy < 4; gy++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, (h / 4) * gy); ctx2d.lineTo(w, (h / 4) * gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#DCE9FA';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
        }, { width: 512, height: 320, roughness: 0.16, metalness: 0.32, transparent: false });
        mountSurfaceDecal('solar_cell_surface', solFrame, matSolarGrid, [1.38 * S, 0.82 * S], { face: '+y', surfaceOffset: 0.008 * S, parent: animGroup });

        // Cargo Supply Crate on front-left plinth apron (+X, +Z)
        const crateX = L.rDome * 0.64 + 0.36 * S;
        const crateZ = L.rDome * 0.64 + 0.24 * S;
        const crate = markNamedPart(makeMesh('dome_cargo_crate', makeRoundedBox(0.62 * S, 0.44 * S, 0.48 * S, 0.05 * S, 2, 2.5), matTrim));
        crate.position.set(crateX, L.plinthH + 0.20 * S, crateZ);
        crate.rotation.y = 0.42;
        const crateLid = makeMesh('dome_cargo_crate_lid', makeRoundedBox(0.66 * S, 0.08 * S, 0.52 * S, 0.03 * S, 1, 2.5), matDarkMetal);
        crateLid.position.set(crateX, L.plinthH + 0.44 * S, crateZ);
        crateLid.rotation.y = 0.42;
        animGroup.add(crate, crateLid);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, rampZ + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crownY + 0.42 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_port_rear', animGroup, [0, L.plinthH + 0.62 * S, eclssZ - 0.54 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, domeShell, crownRing], { name: 'col_dome_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([airlockTunnel, hatchFrame], { name: 'col_dome_airlock', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}