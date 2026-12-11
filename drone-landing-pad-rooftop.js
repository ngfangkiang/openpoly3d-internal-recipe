// Asset: drone_landing_pad_rooftop | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Rooftop Drone Landing Pad with elevated octagonal deck, access penthouse, HVAC bank,
// optional radar mast + charging bay, perimeter safety rails, and 512px pad & signage decals.

export const meta = {
    id: 'drone_landing_pad_rooftop',
    name: 'Rooftop Drone Landing Pad',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['drone', 'landing_pad', 'rooftop', 'helipad', 'cyberpunk', 'scifi', 'structure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_slate', options: ['neo_slate', 'rescue_amber', 'corp_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.6, step: 0.3 },
        hasRadarAndChargingBay: { type: 'boolean', group: 'structure', default: true },
        hasPerimeterRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neo Slate Droneport',
            values: { colorway: 'neo_slate', accentColor: '', padWidth: 5.0, hasRadarAndChargingBay: true, hasPerimeterRails: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Roof Deck',
            values: { colorway: 'corp_white', accentColor: '', padWidth: 4.4, hasRadarAndChargingBay: false, hasPerimeterRails: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rescue Helipad',
            values: { colorway: 'rescue_amber', accentColor: '', padWidth: 5.6, hasRadarAndChargingBay: true, hasPerimeterRails: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Beacon Landing',
            values: { colorway: 'neo_slate', accentColor: '#00E5FF', padWidth: 5.0, hasRadarAndChargingBay: true, hasPerimeterRails: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Corp Express Pad',
            values: { colorway: 'corp_white', accentColor: '#FF3B6B', padWidth: 5.3, hasRadarAndChargingBay: true, hasPerimeterRails: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['delivery_quadcopter_drone', 'cyberpunk_billboard_tower', 'rooftop_hvac_chiller_unit', 'automated_cargo_locker_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_slate', 'rescue_amber', 'corp_white'], 'neo_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padWidth = clamp(options.padWidth, 4.4, 5.6, 5.0);
    const hasRadarAndChargingBay = options.hasRadarAndChargingBay !== undefined ? Boolean(options.hasRadarAndChargingBay) : true;
    const hasPerimeterRails = options.hasPerimeterRails !== undefined ? Boolean(options.hasPerimeterRails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, padWidth, hasRadarAndChargingBay, hasPerimeterRails, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_slate: { concrete: '#6A727E', deck: '#2E343E', hull: '#3E4858', steel: '#A8B6C4', hazard: '#E8A838', glow: '#00E5FF' },
        rescue_amber: { concrete: '#727882', deck: '#2B3038', hull: '#C94A38', steel: '#B8C4D0', hazard: '#F2B830', glow: '#FF9E2C' },
        corp_white: { concrete: '#8A929C', deck: '#343C48', hull: '#DCE4EC', steel: '#7D8A98', hazard: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPadVal = (padWidth * 0.34) * S;
    const plinthWVal = (padWidth + 0.65) * S;
    const plinthDVal = (padWidth + 0.25) * S;
    const plinthHVal = 0.34 * S;
    const padYVal = plinthHVal + 0.78 * S;
    const padHVal = 0.22 * S;
    const padZVal = 0.42 * S;
    const kioskWVal = 1.62 * S;
    const kioskHVal = 2.08 * S;
    const kioskDVal = 1.38 * S;
    const kioskXVal = -(plinthWVal * 0.5 - kioskWVal * 0.5 - 0.36 * S);
    const kioskZVal = -(plinthDVal * 0.5 - kioskDVal * 0.5 - 0.34 * S);
    const hvacWVal = 1.24 * S;
    const hvacHVal = 0.96 * S;
    const hvacDVal = 0.98 * S;
    const hvacXVal = plinthWVal * 0.5 - hvacWVal * 0.5 - 0.40 * S;
    const hvacZVal = -(plinthDVal * 0.5 - hvacDVal * 0.5 - 0.38 * S);

    const L = strictLayout({
        S,
        plinthW: plinthWVal,
        plinthH: plinthHVal,
        plinthD: plinthDVal,
        rPad: rPadVal,
        padY: padYVal,
        padH: padHVal,
        padZ: padZVal,
        padTopY: padYVal + padHVal * 0.5 + 0.03 * S,
        rCore: rPadVal * 0.36,
        kioskW: kioskWVal,
        kioskH: kioskHVal,
        kioskD: kioskDVal,
        kioskX: kioskXVal,
        kioskZ: kioskZVal,
        kioskTopY: plinthHVal - 0.03 * S + kioskHVal,
        hvacW: hvacWVal,
        hvacH: hvacHVal,
        hvacD: hvacDVal,
        hvacX: hvacXVal,
        hvacZ: hvacZVal,
        parapetH: 0.36 * S,
        parapetT: 0.20 * S,
        mastH: 1.72 * S,
        rDish: 0.34 * S
    });

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_pad_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.74, metalness: 0.06, microKind: 'rubber'
    });
    const matHull = makeMat('mat_pad_hull', 'secondary_trim', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_pad_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkSteel = makeMat('mat_pad_dark_steel', 'metal_hardware', {
        color: '#343B46', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matHazard = makeMat('mat_pad_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_pad_beacon_red', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.12, metalness: 0.06,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.38,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_deck) matByName.mat_pad_deck.color.set(p.deck);
        if (matByName.mat_pad_hull) matByName.mat_pad_hull.color.set(p.hull);
        if (matByName.mat_pad_steel) matByName.mat_pad_steel.color.set(p.steel);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.30);
            setNightEmissive(matByName.mat_pad_glow, g, 1.55);
        }
        if (matByName.mat_pad_beacon_red) {
            setDayEmissive(matByName.mat_pad_beacon_red, '#FF3B6B', 0.38);
            setNightEmissive(matByName.mat_pad_beacon_red, '#FF3B6B', 1.65);
        }
    });

    // 1. Rooftop Plinth & Parapet Curb
    const plinth = markNamedPart(makeMesh('rooftop_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roofInset = 0.08 * S;
    const innerSpanX = L.plinthW - roofInset * 2;
    const innerSpanZ = L.plinthD - roofInset * 2;
    const parapetY = L.plinthH + L.parapetH * 0.5 - 0.02 * S;
    const paraBack = makeMesh('rooftop_parapet_back', makeRoundedBox(innerSpanX, L.parapetH, L.parapetT, 0.03 * S, 1, 2.5), matConcrete);
    paraBack.position.set(0, parapetY, -(innerSpanZ * 0.5 - L.parapetT * 0.5));
    const paraCapBack = makeMesh('rooftop_coping_back', makeRoundedBox(innerSpanX + 0.04 * S, 0.06 * S, L.parapetT + 0.04 * S, 0.015 * S, 1, 2.5), matSteel);
    paraCapBack.position.set(0, L.plinthH + L.parapetH + 0.01 * S, -(innerSpanZ * 0.5 - L.parapetT * 0.5));
    animGroup.add(paraBack, paraCapBack);

    const sideParaLen = innerSpanZ - L.parapetT * 2 - 0.04 * S;
    const sideParaGeo = makeRoundedBox(L.parapetT, L.parapetH, sideParaLen, 0.03 * S, 1, 2.5);
    const sideCapGeo = makeRoundedBox(L.parapetT + 0.04 * S, 0.06 * S, sideParaLen + 0.02 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sp = makeMesh(`rooftop_parapet_${tag}`, sideParaGeo, matConcrete);
        sp.position.set(sx * (innerSpanX * 0.5 - L.parapetT * 0.5), parapetY, 0);
        const sc = makeMesh(`rooftop_coping_${tag}`, sideCapGeo, matSteel);
        sc.position.set(sx * (innerSpanX * 0.5 - L.parapetT * 0.5), L.plinthH + L.parapetH + 0.01 * S, 0);
        animGroup.add(sp, sc);
    }
    sideParaGeo.dispose(); sideCapGeo.dispose();

    const frontWingW = (innerSpanX - 1.56 * S) * 0.5;
    const frontParaGeo = makeRoundedBox(frontWingW, L.parapetH, L.parapetT, 0.03 * S, 1, 2.5);
    const frontCapGeo = makeRoundedBox(frontWingW + 0.03 * S, 0.06 * S, L.parapetT + 0.04 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fx = sx * (innerSpanX * 0.5 - frontWingW * 0.5);
        const fp = makeMesh(`rooftop_parapet_front_${tag}`, frontParaGeo, matConcrete);
        fp.position.set(fx, parapetY, innerSpanZ * 0.5 - L.parapetT * 0.5);
        const fc = makeMesh(`rooftop_coping_front_${tag}`, frontCapGeo, matSteel);
        fc.position.set(fx, L.plinthH + L.parapetH + 0.01 * S, innerSpanZ * 0.5 - L.parapetT * 0.5);
        animGroup.add(fp, fc);
    }
    frontParaGeo.dispose(); frontCapGeo.dispose();

    // 2. Elevated Octagonal Drone Landing Pad & Sub-Structure
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.25);
        octPts.push([Math.cos(ang) * L.rPad, Math.sin(ang) * L.rPad]);
    }
    const padDeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.padH, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const padDeck = markNamedPart(makeMesh('landing_pad_deck', padDeckGeo, matDeck));
    padDeck.position.set(0, L.padY, L.padZ);
    animGroup.add(padDeck);
    padDeckGeo.dispose();

    const subPts = octPts.map(([x, z]) => [x * 0.90, z * 0.90]);
    const subCollarGeo = makeBeveledExtrude(subPts, 0.14 * S, 0.02 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 1 });
    const subCollar = makeMesh('landing_pad_subcollar', subCollarGeo, matDarkSteel);
    subCollar.position.set(0, L.padY - L.padH * 0.5 - 0.06 * S, L.padZ);
    animGroup.add(subCollar);
    subCollarGeo.dispose();

    const coreH = L.padY - L.plinthH - 0.06 * S;
    const coreGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.16, 0], [L.rCore * 1.12, 0.12 * S],
        [L.rCore * 0.88, 0.20 * S], [L.rCore * 0.84, coreH - 0.14 * S],
        [L.rCore * 1.06, coreH], [0, coreH]
    ], 12);
    const padCore = markNamedPart(makeMesh('landing_pad_pedestal', coreGeo, matDarkSteel));
    padCore.position.set(0, L.plinthH - 0.02 * S, L.padZ);
    animGroup.add(padCore);
    coreGeo.dispose();

    const footPadGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 1, 2.5);
    for (const [li, angDeg] of [[1, 45], [2, 135], [3, 225], [4, 315]]) {
        const rad = (angDeg * Math.PI) / 180;
        const bx = Math.cos(rad) * (L.rPad * 0.68);
        const bz = L.padZ + Math.sin(rad) * (L.rPad * 0.68);
        const tx = Math.cos(rad) * (L.rPad * 0.76);
        const tz = L.padZ + Math.sin(rad) * (L.rPad * 0.76);
        makeStrutBetween(`pad_support_leg_${li}`, [bx, L.plinthH + 0.02 * S, bz], [tx, L.padY - 0.08 * S, tz], [0.065 * S, 0.055 * S], matSteel, { parent: animGroup, embed: 0.04 * S });
        const fPad = makeMesh(`pad_leg_foot_${li}`, footPadGeo, matDarkSteel);
        fPad.position.set(bx, L.plinthH + 0.03 * S, bz);
        animGroup.add(fPad);
    }
    footPadGeo.dispose();

    // 4 High-Vis Corner Bumpers + Touchdown LED Pucks
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    const puckBaseGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const puckLensGeo = new THREE.SphereGeometry(0.058 * S, 10, 8);
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
        const rx = Math.cos(ang) * (L.rPad * 0.90);
        const rz = L.padZ + Math.sin(ang) * (L.rPad * 0.90);
        const bump = makeMesh(`pad_corner_bumper_${bi + 1}`, bumperGeo, matHazard);
        bump.position.set(rx, L.padY + 0.01 * S, rz);
        bump.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(bump);

        const px = Math.cos(ang) * (L.rPad * 0.79);
        const pz = L.padZ + Math.sin(ang) * (L.rPad * 0.79);
        const pBase = makeMesh(`pad_led_puck_base_${bi + 1}`, puckBaseGeo, matDarkSteel);
        pBase.position.set(px, L.padTopY - 0.015 * S, pz);
        const pLens = makeMesh(`pad_led_puck_lens_${bi + 1}`, puckLensGeo, matGlow, false);
        pLens.position.set(px, L.padTopY + 0.035 * S, pz);
        pLens.scale.set(1, 0.55, 1);
        animGroup.add(pBase, pLens);
    }
    bumperGeo.dispose(); puckBaseGeo.dispose(); puckLensGeo.dispose();

    // 512px Circular Landing Pad Marking Decal
    const matPadDecal = makeCanvasDecal('mat_pad_marking_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = '#252B34';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2); ctx2d.fill();

        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (let k = 0; k < 8; k++) {
            const a0 = k * Math.PI * 0.25 + 0.08;
            const a1 = a0 + Math.PI * 0.25 - 0.16;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, a0, a1); ctx2d.stroke();
        }

        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 10;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx + dx * w * 0.26, cy + dy * h * 0.26);
            ctx2d.lineTo(cx + dx * w * 0.33, cy + dy * h * 0.33);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 164px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', cx, cy - 8, 180);

        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DRONE PAD 01', cx, cy + 124, 240);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const decalDiam = L.rPad * 1.48;
    mountSurfaceDecal('landing_pad_marking', padDeck, matPadDecal, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 3. Stepped Steel Access Staircase (Front-Left to Pad Edge)
    const stairX = -L.rPad * 0.56;
    const stairZBot = L.padZ + L.rPad * 0.96 + 0.54 * S;
    const stairZTop = L.padZ + L.rPad * 0.88;
    const treadCount = 4;
    const treadGeo = makeRoundedBox(0.68 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5);
    for (let ti = 0; ti < treadCount; ti++) {
        const f = (ti + 0.5) / treadCount;
        const ty = L.plinthH + f * (L.padTopY - L.plinthH - 0.04 * S);
        const tz = stairZBot + f * (stairZTop - stairZBot);
        const tread = makeMesh(`pad_stair_tread_${ti + 1}`, treadGeo, matSteel);
        tread.position.set(stairX, ty, tz);
        animGroup.add(tread);
    }
    treadGeo.dispose();
    for (const sx of [-1, 1]) {
        const rx = stairX + sx * 0.32 * S;
        makeStrutBetween(`pad_stair_stringer_${sx > 0 ? 'l' : 'r'}`, [rx, L.plinthH + 0.02 * S, stairZBot + 0.06 * S], [rx, L.padTopY - 0.05 * S, stairZTop - 0.04 * S], 0.032 * S, matDarkSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`pad_stair_handrail_${sx > 0 ? 'l' : 'r'}`, [rx, L.plinthH + 0.54 * S, stairZBot + 0.04 * S], [rx, L.padTopY + 0.44 * S, stairZTop - 0.02 * S], 0.020 * S, matHazard, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`pad_stair_post_bot_${sx > 0 ? 'l' : 'r'}`, [rx, L.plinthH, stairZBot + 0.04 * S], [rx, L.plinthH + 0.56 * S, stairZBot + 0.04 * S], 0.022 * S, matDarkSteel, { parent: animGroup, embed: 0.02 * S });
    }

    // 4. Hero Asymmetric Rooftop Access Penthouse & Control Kiosk (Back-Left)
    const kioskBaseY = L.plinthH - 0.03 * S;
    const kioskBody = markNamedPart(makeMesh('rooftop_kiosk_body', bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.06 * S, 2, 2.5, 0.94)), matHull));
    kioskBody.position.set(L.kioskX, kioskBaseY + L.kioskH * 0.5, L.kioskZ);
    animGroup.add(kioskBody);

    const kioskCap = makeMesh('rooftop_kiosk_roof_cap', makeRoundedBox(L.kioskW + 0.14 * S, 0.14 * S, L.kioskD + 0.14 * S, 0.035 * S, 2, 2.5), matDarkSteel);
    kioskCap.position.set(L.kioskX, L.kioskTopY + 0.05 * S, L.kioskZ);
    animGroup.add(kioskCap);

    const kioskDoor = markNamedPart(makeMesh('kiosk_access_door', makeRecessedPanel(0.76 * S, 1.38 * S, 0.22 * S, 0.08 * S, 0.14 * S, 0.02 * S), matDarkSteel));
    kioskDoor.position.set(L.kioskX - 0.22 * S, kioskBaseY + 0.72 * S, L.kioskZ + L.kioskD * 0.5 + 0.05 * S);
    animGroup.add(kioskDoor);

    const doorHandle = makeMesh('kiosk_door_handle', makeRoundedBox(0.05 * S, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.5), matHazard);
    doorHandle.position.set(L.kioskX + 0.04 * S, kioskBaseY + 0.72 * S, L.kioskZ + L.kioskD * 0.5 + 0.12 * S);
    animGroup.add(doorHandle);

    const obsFrame = makeMesh('kiosk_obs_window_frame', makeRecessedPanel(0.20 * S, 0.56 * S, 0.78 * S, 0.06 * S, 0.11 * S, 0.018 * S, { upAxis: '+x' }), matDarkSteel);
    obsFrame.position.set(L.kioskX + L.kioskW * 0.5 + 0.03 * S, kioskBaseY + 1.38 * S, L.kioskZ + 0.08 * S);
    const obsGlass = makeMesh('kiosk_obs_window_glass', makeRoundedBox(0.04 * S, 0.42 * S, 0.64 * S, 0.01 * S, 1, 2.5), matGlass, false);
    obsGlass.position.set(L.kioskX + L.kioskW * 0.5 + 0.06 * S, kioskBaseY + 1.38 * S, L.kioskZ + 0.08 * S);
    const obsGlowBar = makeMesh('kiosk_status_strip', makeRoundedBox(0.05 * S, 0.07 * S, 0.66 * S, 0.012 * S, 1, 2.5), matGlow, false);
    obsGlowBar.position.set(L.kioskX + L.kioskW * 0.5 + 0.05 * S, kioskBaseY + 1.72 * S, L.kioskZ + 0.08 * S);
    animGroup.add(obsFrame, obsGlass, obsGlowBar);

    const matKioskSign = makeCanvasDecal('mat_kiosk_neon_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRONE PORT', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ROOFTOP SECTOR 01', w * 0.5, h * 0.76, w - 64);
    }, {
        width: 512, height: 192, roughness: 0.22, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('kiosk_neon_sign', kioskBody, matKioskSign, [1.26 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.74 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 5. Back-Right Mechanical HVAC Chiller & Cable Conduits (Back-3/4 & Top-Down Detail)
    const hvacUnit = markNamedPart(makeMesh('rooftop_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(L.hvacW, L.hvacH, L.hvacD, 0.05 * S, 2, 2.5)), matSteel));
    hvacUnit.position.set(L.hvacX, L.plinthH + L.hvacH * 0.5 - 0.02 * S, L.hvacZ);
    animGroup.add(hvacUnit);

    const hvacVent = makeMesh('rooftop_hvac_vent', makeRecessedPanel(0.76 * S, 0.52 * S, 0.16 * S, 0.07 * S, 0.10 * S, 0.015 * S), matDarkSteel);
    hvacVent.position.set(L.hvacX, L.plinthH + L.hvacH * 0.52, L.hvacZ + L.hvacD * 0.5 + 0.03 * S);
    const hvacFanRing = makeMesh('rooftop_hvac_fan_shroud', makeLatheProfile([[0, 0], [0.30 * S, 0], [0.30 * S, 0.12 * S], [0.24 * S, 0.14 * S], [0, 0.14 * S]], 12), matDarkSteel);
    hvacFanRing.position.set(L.hvacX, L.plinthH + L.hvacH - 0.02 * S, L.hvacZ);
    animGroup.add(hvacVent, hvacFanRing);

    const conduitPts1 = [
        [L.hvacX - L.hvacW * 0.42, L.plinthH + 0.26 * S, L.hvacZ + 0.10 * S],
        [L.hvacX - L.hvacW * 0.62, L.plinthH + 0.10 * S, L.hvacZ + 0.35 * S],
        [0.42 * S, L.plinthH + 0.08 * S, L.padZ - 0.30 * S],
        [0.14 * S, L.plinthH + 0.24 * S, L.padZ]
    ];
    const conduit1Geo = makeTaperedTube(conduitPts1, 0.048 * S, 16, 8);
    animGroup.add(makeMesh('rooftop_power_conduit_r', conduit1Geo, matDarkSteel));
    conduit1Geo.dispose();

    const conduitPts2 = [
        [L.kioskX + L.kioskW * 0.44, L.plinthH + 0.24 * S, L.kioskZ + 0.24 * S],
        [L.kioskX + L.kioskW * 0.66, L.plinthH + 0.09 * S, L.kioskZ + 0.58 * S],
        [-0.36 * S, L.plinthH + 0.08 * S, L.padZ - 0.24 * S],
        [-0.14 * S, L.plinthH + 0.22 * S, L.padZ]
    ];
    const conduit2Geo = makeTaperedTube(conduitPts2, 0.044 * S, 16, 8);
    animGroup.add(makeMesh('rooftop_power_conduit_l', conduit2Geo, matHazard));
    conduit2Geo.dispose();

    // 6. Structure Knob 1: Radar Mast + Automated Charging Bay
    let roofMountY = L.kioskTopY + 0.14 * S;
    if (hasRadarAndChargingBay) {
        const mastX = L.kioskX - 0.24 * S;
        const mastZ = L.kioskZ - 0.18 * S;
        const mastBaseY = L.kioskTopY + 0.08 * S;
        const mastGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.12 * S],
            [0.085 * S, 0.22 * S], [0.055 * S, L.mastH], [0, L.mastH]
        ], 10);
        const mast = markNamedPart(makeMesh('radar_mast_tower', mastGeo, matSteel));
        mast.position.set(mastX, mastBaseY, mastZ);
        animGroup.add(mast);
        mastGeo.dispose();

        const dishY = mastBaseY + L.mastH * 0.64;
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0], [L.rDish, 0.14 * S], [L.rDish * 0.94, 0.16 * S],
            [0.06 * S, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matHull));
        dish.position.set(mastX + 0.14 * S, dishY, mastZ + 0.12 * S);
        dish.rotation.set(Math.PI * 0.42, 0.35, -0.22);
        animGroup.add(dish);
        dishGeo.dispose();

        makeStrutBetween('radar_dish_arm', [mastX, dishY, mastZ], [mastX + 0.14 * S, dishY, mastZ + 0.12 * S], 0.026 * S, matDarkSteel, { parent: animGroup, embed: 0.02 * S });

        const beaconTopY = mastBaseY + L.mastH + 0.08 * S;
        const mastBeacon = markNamedPart(makeMesh('beacon_core', new THREE.SphereGeometry(0.085 * S, 10, 8), matBeaconRed, false));
        mastBeacon.position.set(mastX, beaconTopY, mastZ);
        animGroup.add(mastBeacon);
        roofMountY = beaconTopY + 0.12 * S;

        // Automated Drone Charging Dock at Rear of Landing Pad
        const dockZ = L.padZ - L.rPad * 0.86;
        const dockBody = markNamedPart(makeMesh('drone_charging_dock', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.56 * S, 0.42 * S, 0.04 * S, 2, 2.5)), matHull));
        dockBody.position.set(0, L.padTopY + 0.25 * S, dockZ);
        animGroup.add(dockBody);

        const dockStatus = makeMesh('charging_dock_led_bar', makeRoundedBox(0.68 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        dockStatus.position.set(0, L.padTopY + 0.44 * S, dockZ + 0.21 * S);
        animGroup.add(dockStatus);

        for (const sx of [-1, 1]) {
            makeStrutBetween(`charging_arm_${sx > 0 ? 'l' : 'r'}`, [sx * 0.30 * S, L.padTopY + 0.24 * S, dockZ + 0.16 * S], [sx * 0.34 * S, L.padTopY + 0.18 * S, dockZ + 0.48 * S], 0.026 * S, matHazard, { parent: animGroup, embed: 0.02 * S });
        }

        const matCyberGrid = makeCanvasDecal('mat_dock_cyber_panel', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#161C26', primaryColor: glowHex, accentColor: pal.hazard });
        }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
        mountSurfaceDecal('charging_dock_panel', dockBody, matCyberGrid, [0.56 * S, 0.26 * S], {
            face: '+z', offsetUV: [0, -0.04 * S], surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // 7. Structure Knob 2: Perimeter Safety Rails & Corner Floodlight Stanchions
    if (hasPerimeterRails) {
        const railH = 0.46 * S;
        const postAngles = [0, 45, 135, 180, 225, 270, 315];
        const postPositions = [];
        for (let pi = 0; pi < postAngles.length; pi++) {
            const rad = (postAngles[pi] * Math.PI) / 180;
            const px = Math.cos(rad) * (L.rPad * 0.94);
            const pz = L.padZ + Math.sin(rad) * (L.rPad * 0.94);
            postPositions.push([px, pz]);
            makeStrutBetween(`pad_rail_post_${pi + 1}`, [px, L.padTopY - 0.03 * S, pz], [px, L.padTopY + railH, pz], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
        const railPairs = [[0, 1], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]];
        for (let ri = 0; ri < railPairs.length; ri++) {
            const [a, b] = railPairs[ri];
            const [ax, az] = postPositions[a];
            const [bx, bz] = postPositions[b];
            makeStrutBetween(`pad_safety_rail_top_${ri + 1}`, [ax, L.padTopY + railH - 0.02 * S, az], [bx, L.padTopY + railH - 0.02 * S, bz], 0.018 * S, matHazard, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`pad_safety_rail_mid_${ri + 1}`, [ax, L.padTopY + railH * 0.50, az], [bx, L.padTopY + railH * 0.50, bz], 0.014 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 8. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.kioskX - 0.24 * S, roofMountY, L.kioskZ - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.padTopY + 0.02 * S, L.padZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_rooftop_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(padDeck, { name: 'col_landing_pad', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(kioskBody, { name: 'col_kiosk_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}