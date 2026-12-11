// Asset: urban_bus_shelter | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban transit bus shelter with cantilevered canopy, slatted bench, ad lightbox & smart ticker.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'urban_bus_shelter',
    name: 'Urban Bus Shelter',
    pack: 'signage_billboard',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.4,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'night_lit_signage', 'commuter_seating', 'customizable_colorway'],
    sceneTags: ['urban', 'city', 'bus_shelter', 'transit', 'street_furniture', 'signage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    socketDescriptions: {
        seat_point_1: 'Left commuter bench seat anchor for seated characters or small bags',
        seat_point_2: 'Right commuter bench seat anchor for seated characters or small bags',
        top_stack: 'Canopy roof center for rooftop signage, antennas, or weather VFX',
        wall_mount: 'Rear transit panel mount for extra route boards or ticket scanners'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'metro_slate',
            options: ['metro_slate', 'emerald_eco', 'crimson_express']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        shelterWidth: {
            type: 'number',
            group: 'proportion',
            default: 3.6,
            min: 3.0,
            max: 4.4,
            step: 0.2
        },
        hasAdLightbox: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasTransitAmenities: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Metro Transit Shelter',
            values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.6, hasAdLightbox: true, hasTransitAmenities: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sidewalk Stop',
            values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.0, hasAdLightbox: false, hasTransitAmenities: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Express Hub Pavilion',
            values: { colorway: 'crimson_express', accentColor: '', shelterWidth: 4.4, hasAdLightbox: true, hasTransitAmenities: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Commuter Hub',
            values: { colorway: 'metro_slate', accentColor: '#00E5FF', shelterWidth: 3.8, hasAdLightbox: true, hasTransitAmenities: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Eco Lightbox Stop',
            values: { colorway: 'emerald_eco', accentColor: '#FF9E2C', shelterWidth: 4.0, hasAdLightbox: true, hasTransitAmenities: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'urban_street_lamp',
        'city_traffic_signal',
        'sidewalk_ticket_kiosk',
        'modular_city_bench'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_slate', 'emerald_eco', 'crimson_express'], 'metro_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shelterWidth = clamp(options.shelterWidth, 3.0, 4.4, 3.6);
    const hasAdLightbox = options.hasAdLightbox !== undefined ? Boolean(options.hasAdLightbox) : true;
    const hasTransitAmenities = options.hasTransitAmenities !== undefined ? Boolean(options.hasTransitAmenities) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, shelterWidth, hasAdLightbox, hasTransitAmenities, nightMode, scale: S
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_slate: {
            frame: '#3A414A',
            trim: '#B8C4D0',
            wood: '#9C6B3F',
            concrete: '#7E8690',
            glass: '#8FD3F4',
            accent: '#2F6FD6',
            glow: '#00E5FF',
            posterBg: '#1D3557',
            posterStripe: '#FF9E2C'
        },
        emerald_eco: {
            frame: '#2E4A3E',
            trim: '#C9C4B4',
            wood: '#A67245',
            concrete: '#828884',
            glass: '#9AE0D2',
            accent: '#3B8C5A',
            glow: '#FF9E2C',
            posterBg: '#1E4A38',
            posterStripe: '#6EE7B7'
        },
        crimson_express: {
            frame: '#333942',
            trim: '#C4CCD4',
            wood: '#7A4E2D',
            concrete: '#777E88',
            glass: '#94CCF0',
            accent: '#C93B4B',
            glow: '#FFBE42',
            posterBg: '#5A1E2A',
            posterStripe: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const plinthW = (shelterWidth + 0.88) * S;
    const plinthH = 0.12 * S;
    const plinthD = 1.88 * S;
    const frameW = shelterWidth * S;
    const colH = 2.38 * S;
    const rearZ = -0.56 * S;
    const roofW = (shelterWidth + 0.42) * S;
    const roofD = 1.66 * S;
    const roofThick = 0.14 * S;
    const roofCenterZ = 0.08 * S;
    const roofY = plinthH + colH + 0.04 * S;
    const roofTopY = roofY + roofThick * 0.5;
    const benchW = Math.max(1.38 * S, (shelterWidth - (hasAdLightbox ? 1.52 : 1.05)) * S);
    const benchCenterX = hasAdLightbox ? -0.34 * S : 0;
    const benchZ = rearZ + 0.34 * S;
    const seatTopY = plinthH + 0.47 * S;
    const mapX = benchCenterX - benchW * 0.16;
    const mapY = plinthH + 1.44 * S;
    const rPost = 0.055 * S;
    const rPipe = 0.028 * S;
    const rTotem = 0.042 * S;
    const rBollard = 0.052 * S;

    const L = strictLayout({
        S, smooth, plinthW, plinthH, plinthD, frameW, colH, rearZ,
        roofW, roofD, roofThick, roofCenterZ, roofY, roofTopY,
        benchW, benchCenterX, benchZ, seatTopY, mapX, mapY,
        rPost, rPipe, rTotem, rBollard
    });

    const matConcrete = makeMat('mat_bus_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02
    });
    const matFrame = makeMat('mat_bus_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_bus_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_bus_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.14
    });
    const matWood = makeMat('mat_bus_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matDark = makeMat('mat_bus_dark', 'secondary_trim', {
        color: '#2C313A', roughness: 0.64, metalness: 0.12, microKind: 'rubber'
    });
    const matSolar = makeMat('mat_bus_solar', 'secondary_trim', {
        color: '#1C2E4A', roughness: 0.18, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_bus_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bus_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPosterDecal = makeCanvasDecal('mat_bus_poster_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.posterBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.posterStripe;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.40, w * 0.27, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(w * 0.14, h * 0.72, w * 0.72, h * 0.05);
        ctx2d.fillRect(w * 0.22, h * 0.81, w * 0.56, h * 0.035);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('METRO LINE', w * 0.5, h * 0.15, w - 72);
        ctx2d.fillStyle = pal.posterBg;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('GO GREEN', w * 0.5, h * 0.43, w * 0.48);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.28, metalness: 0.04,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.95
    });

    const matRouteDecal = makeCanvasDecal('mat_bus_route_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CITY TRANSIT MAP', 24, h * 0.15, w - 48);
        ctx2d.strokeStyle = '#2F6FD6';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(42, h * 0.42);
        ctx2d.lineTo(w * 0.46, h * 0.42);
        ctx2d.lineTo(w * 0.62, h * 0.68);
        ctx2d.lineTo(w - 42, h * 0.68);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(42, h * 0.78);
        ctx2d.lineTo(w * 0.36, h * 0.56);
        ctx2d.lineTo(w - 42, h * 0.38);
        ctx2d.stroke();
        for (const [sx, sy] of [[80, 0.42], [210, 0.42], [330, 0.68], [440, 0.68]]) {
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.beginPath();
            ctx2d.arc(sx, h * sy, 10, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#1E242B';
            ctx2d.lineWidth = 4;
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.04,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
        nightEmissive: '#EBF4FF', nightEmissiveIntensity: 0.42
    });

    const matTickerDecal = makeCanvasDecal('mat_bus_ticker_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('42 EXPRESS   3 MIN', 26, h * 0.46, w - 52);
        ctx2d.fillStyle = '#FFBE42';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('18 CENTRAL   9 MIN', 26, h * 0.80, w - 52);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bus_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w * 0.30, h * 0.28, w * 0.40, h * 0.36);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(w * 0.35, h * 0.34, w * 0.30, h * 0.14);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BUS', w * 0.5, h * 0.82, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bus_frame) matByName.mat_bus_frame.color.set(p.frame);
        if (matByName.mat_bus_trim) matByName.mat_bus_trim.color.set(p.trim);
        if (matByName.mat_bus_wood) matByName.mat_bus_wood.color.set(p.wood);
        if (matByName.mat_bus_concrete) matByName.mat_bus_concrete.color.set(p.concrete);
        if (matByName.mat_bus_accent) matByName.mat_bus_accent.color.set(p.accent);
        if (matByName.mat_bus_glass) matByName.mat_bus_glass.color.set(p.glass);
        if (matByName.mat_bus_led_glow) {
            matByName.mat_bus_led_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bus_led_glow, gHex, 0.20);
            setNightEmissive(matByName.mat_bus_led_glow, gHex, 1.45);
        }
        if (matByName.mat_bus_ticker_decal) {
            setDayEmissive(matByName.mat_bus_ticker_decal, gHex, 0.35);
            setNightEmissive(matByName.mat_bus_ticker_decal, gHex, 1.35);
        }
    });

    const plinthGroup = makeGroup('plinth_group');
    const backWallGroup = makeGroup('backwall_group');
    const canopyGroup = makeGroup('canopy_group');
    animGroup.add(plinthGroup, backWallGroup, canopyGroup);

    const plinthMesh = markNamedPart(makeMesh(
        'shelter_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, L.smooth),
        matConcrete
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinthMesh);

    const tactileStrip = makeMesh(
        'curb_tactile_strip',
        makeRoundedBox(L.plinthW - 0.32 * S, 0.016 * S, 0.14 * S, 0.005 * S, 1, 2.5),
        matAccent
    );
    tactileStrip.position.set(0, L.plinthH + 0.006 * S, L.plinthD * 0.5 - 0.14 * S);
    plinthGroup.add(tactileStrip);

    const colXs = [-L.frameW * 0.44, 0, L.frameW * 0.44];
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.colH + 0.06 * S, L.rPost * 2.1, 0.018 * S, 2, L.smooth));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 3.6, 0.06 * S, L.rPost * 3.6, 0.014 * S, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 6);

    for (const [ci, cx] of colXs.entries()) {
        const col = makeMesh(`shelter_column_${ci + 1}`, colGeo, matFrame);
        col.position.set(cx, L.plinthH + L.colH * 0.5, L.rearZ);
        if (ci === 0) markNamedPart(col);
        backWallGroup.add(col);

        const flange = makeMesh(`column_flange_${ci + 1}`, flangeGeo, matDark);
        flange.position.set(cx, L.plinthH + 0.025 * S, L.rearZ);
        backWallGroup.add(flange);

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`flange_bolt_${ci + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
            bolt.position.set(cx + sx * L.rPost * 1.25, L.plinthH + 0.058 * S, L.rearZ + L.rPost * 1.15);
            backWallGroup.add(bolt);
        }
    }
    colGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose();

    const rafterPts = [
        [L.rearZ - 0.14 * S, -0.14 * S],
        [L.rearZ + 0.06 * S, -0.14 * S],
        [L.rearZ + 0.24 * S, -0.02 * S],
        [L.roofCenterZ + L.roofD * 0.46, 0.02 * S],
        [L.roofCenterZ + L.roofD * 0.46, 0.08 * S],
        [L.rearZ - 0.14 * S, 0.05 * S]
    ];
    const rafterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rafterPts, 0.075 * S, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
    }));
    for (const [ri, rx] of colXs.entries()) {
        const rafter = makeMesh(`canopy_rafter_${ri + 1}`, rafterGeo, matTrim);
        rafter.position.set(rx, L.roofY - 0.06 * S, 0);
        canopyGroup.add(rafter);
    }
    rafterGeo.dispose();

    const canopyRoof = markNamedPart(makeMesh(
        'shelter_canopy_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofThick, L.roofD, 0.045 * S, 2, L.smooth)),
        matFrame
    ));
    canopyRoof.position.set(0, L.roofY, L.roofCenterZ);
    canopyRoof.rotation.x = -0.035;
    canopyGroup.add(canopyRoof);

    const frontFascia = makeMesh(
        'canopy_front_fascia',
        makeRoundedBox(L.roofW - 0.06 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.5),
        matAccent
    );
    frontFascia.position.set(0, L.roofY + 0.018 * S, L.roofCenterZ + L.roofD * 0.5 + 0.008 * S);
    canopyGroup.add(frontFascia);

    const rearGutter = makeMesh(
        'canopy_rear_gutter',
        makeRoundedBox(L.roofW - 0.08 * S, 0.075 * S, 0.085 * S, 0.016 * S, 1, 2.5),
        matTrim
    );
    rearGutter.position.set(0, L.roofY - 0.035 * S, L.roofCenterZ - L.roofD * 0.5 - 0.02 * S);
    canopyGroup.add(rearGutter);

    for (const [pi, px] of [[-1, colXs[0]], [1, colXs[2]]]) {
        makeStrutBetween(
            `rear_downspout_${pi > 0 ? 'r' : 'l'}`,
            [px, L.roofY - 0.05 * S, L.rearZ - L.rPost - 0.04 * S],
            [px, L.plinthH + 0.02 * S, L.rearZ - L.rPost - 0.04 * S],
            L.rPipe,
            matTrim,
            { parent: backWallGroup, embed: 0.02 * S }
        );
    }

    const ledHousing = makeMesh(
        'canopy_led_housing',
        makeRoundedBox(L.frameW * 0.72, 0.036 * S, 0.12 * S, 0.010 * S, 1, 2.5),
        matTrim
    );
    ledHousing.position.set(0, L.roofY - L.roofThick * 0.5 - 0.012 * S, L.rearZ + 0.42 * S);
    canopyGroup.add(ledHousing);

    const ledStrip = markNamedPart(makeMesh(
        'canopy_led_strip',
        makeRoundedBox(L.frameW * 0.68, 0.018 * S, 0.075 * S, 0.006 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.roofY - L.roofThick * 0.5 - 0.028 * S, L.rearZ + 0.42 * S);
    canopyGroup.add(ledStrip);

    const railSpan = colXs[2] - colXs[0];
    const botRail = makeMesh('rear_lower_rail', makeRoundedBox(railSpan, 0.075 * S, 0.068 * S, 0.014 * S, 1, 2.5), matTrim);
    botRail.position.set(0, L.plinthH + 0.24 * S, L.rearZ);
    const topRail = makeMesh('rear_upper_rail', makeRoundedBox(railSpan, 0.075 * S, 0.068 * S, 0.014 * S, 1, 2.5), matTrim);
    topRail.position.set(0, L.plinthH + L.colH - 0.14 * S, L.rearZ);
    backWallGroup.add(botRail, topRail);

    const bayW = (colXs[1] - colXs[0]) - L.rPost * 2 - 0.04 * S;
    const glassH = L.colH - 0.46 * S;
    const glassGeo = makeRoundedBox(bayW, glassH, 0.022 * S, 0.006 * S, 1, 2.5);
    const bandGeo = makeRoundedBox(bayW - 0.02 * S, 0.065 * S, 0.028 * S, 0.004 * S, 1, 2.5);
    for (const [bi, bx] of [[1, (colXs[0] + colXs[1]) * 0.5], [2, (colXs[1] + colXs[2]) * 0.5]]) {
        const pane = makeMesh(`rear_glass_pane_${bi}`, glassGeo, matGlass, false);
        pane.position.set(bx, L.plinthH + 0.26 * S + glassH * 0.5, L.rearZ);
        const safetyBand = makeMesh(`glass_safety_band_${bi}`, bandGeo, matTrim);
        safetyBand.position.set(bx, L.plinthH + 1.18 * S, L.rearZ);
        backWallGroup.add(pane, safetyBand);
    }
    glassGeo.dispose(); bandGeo.dispose();

    const mapFrame = markNamedPart(makeMesh(
        'route_map_frame',
        makeRecessedPanel(0.76 * S, 0.44 * S, 0.065 * S, 0.04 * S, 0.03 * S, 0.008 * S),
        matFrame
    ));
    mapFrame.position.set(L.mapX, L.mapY, L.rearZ + 0.048 * S);
    backWallGroup.add(mapFrame);

    mountSurfaceDecal('route_map_decal', mapFrame, matRouteDecal, [0.64 * S, 0.34 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.004 * S, parent: backWallGroup
    });

    const benchGroup = markNamedPart(makeGroup('shelter_bench'));
    backWallGroup.add(benchGroup);
    const legXs = [L.benchCenterX - L.benchW * 0.38, L.benchCenterX, L.benchCenterX + L.benchW * 0.38];
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.44 * S, 0.36 * S, 0.015 * S, 1, 2.5));
    for (const [li, lx] of legXs.entries()) {
        const leg = makeMesh(`bench_pedestal_${li + 1}`, legGeo, matFrame);
        leg.position.set(lx, L.plinthH + 0.21 * S, L.benchZ);
        benchGroup.add(leg);
        makeStrutBetween(
            `bench_tie_${li + 1}`,
            [lx, L.plinthH + 0.36 * S, L.rearZ],
            [lx, L.plinthH + 0.36 * S, L.benchZ - 0.12 * S],
            0.022 * S,
            matFrame,
            { parent: benchGroup, embed: 0.02 * S }
        );
    }
    legGeo.dispose();

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, 0.036 * S, 0.088 * S, 0.012 * S, 2, L.smooth));
    for (let si = 0; si < 4; si++) {
        const slat = makeMesh(`bench_seat_slat_${si + 1}`, slatGeo, matWood);
        slat.position.set(L.benchCenterX, L.seatTopY - 0.018 * S, L.benchZ - 0.145 * S + si * 0.098 * S);
        benchGroup.add(slat);
    }
    for (let bi = 0; bi < 2; bi++) {
        const backSlat = makeMesh(`bench_back_slat_${bi + 1}`, slatGeo, matWood);
        backSlat.position.set(L.benchCenterX, L.seatTopY + 0.17 * S + bi * 0.115 * S, L.benchZ - 0.21 * S);
        backSlat.rotation.x = Math.PI * 0.44;
        benchGroup.add(backSlat);
    }
    slatGeo.dispose();

    const armGeo = makeRoundedBox(0.048 * S, 0.16 * S, 0.38 * S, 0.014 * S, 1, 2.5);
    for (const [ai, ax] of [[1, L.benchCenterX - L.benchW * 0.46], [2, L.benchCenterX + L.benchW * 0.02]]) {
        const arm = makeMesh(`bench_armrest_${ai}`, armGeo, matTrim);
        arm.position.set(ax, L.seatTopY + 0.08 * S, L.benchZ);
        benchGroup.add(arm);
    }
    armGeo.dispose();

    if (hasAdLightbox) {
        const boxX = L.frameW * 0.44 + 0.02 * S;
        const boxW = 0.22 * S;
        const boxH = L.colH - 0.16 * S;
        const boxD = 1.24 * S;
        const boxZ = L.rearZ + boxD * 0.5 - 0.04 * S;

        const lightbox = markNamedPart(makeMesh(
            'ad_lightbox_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.036 * S, 2, L.smooth)),
            matFrame
        ));
        lightbox.position.set(boxX, L.plinthH + boxH * 0.5 + 0.08 * S, boxZ);
        backWallGroup.add(lightbox);

        const lightboxBase = makeMesh(
            'ad_lightbox_pedestal',
            makeRoundedBox(boxW + 0.04 * S, 0.12 * S, boxD - 0.12 * S, 0.02 * S, 1, 2.5),
            matDark
        );
        lightboxBase.position.set(boxX, L.plinthH + 0.05 * S, boxZ);
        backWallGroup.add(lightboxBase);

        const bezelGeo = makeRoundedBox(boxW + 0.024 * S, boxH - 0.14 * S, boxD - 0.14 * S, 0.024 * S, 1, 2.5);
        const bezel = makeMesh('ad_lightbox_bezel', bezelGeo, matTrim);
        bezel.position.set(boxX, L.plinthH + boxH * 0.5 + 0.08 * S, boxZ);
        backWallGroup.add(bezel);
        bezelGeo.dispose();

        mountSurfaceDecal('ad_poster_outer', bezel, matPosterDecal, [boxD - 0.24 * S, boxH - 0.26 * S], {
            face: '+x', surfaceOffset: 0.005 * S, parent: backWallGroup
        });
        mountSurfaceDecal('ad_poster_inner', bezel, matPosterDecal, [boxD - 0.24 * S, boxH - 0.26 * S], {
            face: '-x', surfaceOffset: 0.005 * S, parent: backWallGroup
        });

        const totemX = -L.plinthW * 0.5 + 0.24 * S;
        const totemZ = L.plinthD * 0.5 - 0.28 * S;
        const totemH = 2.68 * S;
        const totemPole = markNamedPart(makeMesh(
            'bus_stop_totem_pole',
            new THREE.CylinderGeometry(L.rTotem, L.rTotem * 1.15, totemH, 10),
            matTrim
        ));
        totemPole.position.set(totemX, L.plinthH + totemH * 0.5 - 0.02 * S, totemZ);
        backWallGroup.add(totemPole);

        const totemBase = makeMesh(
            'totem_base_collar',
            new THREE.CylinderGeometry(L.rTotem * 1.9, L.rTotem * 2.2, 0.10 * S, 10),
            matDark
        );
        totemBase.position.set(totemX, L.plinthH + 0.04 * S, totemZ);
        backWallGroup.add(totemBase);

        const signDiscGeo = new THREE.CylinderGeometry(0.24 * S, 0.24 * S, 0.048 * S, 16);
        signDiscGeo.rotateX(Math.PI * 0.5);
        const signDisc = markNamedPart(makeMesh('bus_stop_sign_disc', signDiscGeo, matAccent));
        signDisc.position.set(totemX, L.plinthH + totemH - 0.16 * S, totemZ);
        backWallGroup.add(signDisc);
        signDiscGeo.dispose();

        mountSurfaceDecal('bus_sign_front', signDisc, matSignDecal, [0.40 * S, 0.40 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: backWallGroup
        });
        mountSurfaceDecal('bus_sign_back', signDisc, matSignDecal, [0.40 * S, 0.40 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: backWallGroup
        });

        const totemCap = makeMesh('totem_beacon_cap', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
        totemCap.position.set(totemX, L.plinthH + totemH + 0.09 * S, totemZ);
        backWallGroup.add(totemCap);
    } else {
        const wingX = L.frameW * 0.44;
        const wingD = 0.88 * S;
        const wingZ = L.rearZ + wingD * 0.5;
        const wingGlass = markNamedPart(makeMesh(
            'side_windbreak_glass',
            makeRoundedBox(0.024 * S, L.colH - 0.48 * S, wingD, 0.008 * S, 1, 2.5),
            matGlass,
            false
        ));
        wingGlass.position.set(wingX, L.plinthH + 0.26 * S + (L.colH - 0.48 * S) * 0.5, wingZ);
        const wingTopBar = makeMesh('side_windbreak_top', makeRoundedBox(0.062 * S, 0.065 * S, wingD + 0.06 * S, 0.012 * S, 1, 2.5), matTrim);
        wingTopBar.position.set(wingX, L.plinthH + L.colH - 0.14 * S, wingZ);
        const wingBotBar = makeMesh('side_windbreak_bot', makeRoundedBox(0.062 * S, 0.065 * S, wingD + 0.06 * S, 0.012 * S, 1, 2.5), matTrim);
        wingBotBar.position.set(wingX, L.plinthH + 0.24 * S, wingZ);
        backWallGroup.add(wingGlass, wingTopBar, wingBotBar);
    }

    if (hasTransitAmenities) {
        const solarW = Math.min(1.18 * S, L.roofW * 0.32);
        const solarD = 0.78 * S;
        const solarY = L.roofTopY + 0.14 * S;
        const solarFrameGeo = makeRoundedBox(solarW, 0.048 * S, solarD, 0.012 * S, 1, 2.5);
        const solarCellGeo = makeRoundedBox(solarW - 0.08 * S, 0.022 * S, solarD - 0.08 * S, 0.006 * S, 1, 2.5);
        for (const [si, sx] of [[1, -solarW * 0.58], [2, solarW * 0.58]]) {
            const sFrame = makeMesh(`roof_solar_frame_${si}`, solarFrameGeo, matTrim);
            sFrame.position.set(sx, solarY, L.roofCenterZ - 0.08 * S);
            sFrame.rotation.x = 0.16;
            const sCell = makeMesh(`roof_solar_cells_${si}`, solarCellGeo, matSolar);
            sCell.position.set(sx, solarY + 0.024 * S, L.roofCenterZ - 0.08 * S);
            sCell.rotation.x = 0.16;
            canopyGroup.add(sFrame, sCell);
            for (const dz of [-0.24 * S, 0.24 * S]) {
                makeStrutBetween(
                    `solar_strut_${si}_${dz > 0 ? 'f' : 'b'}`,
                    [sx, L.roofTopY - 0.02 * S, L.roofCenterZ - 0.08 * S + dz],
                    [sx, solarY - 0.01 * S, L.roofCenterZ - 0.08 * S + dz],
                    0.022 * S,
                    matFrame,
                    { parent: canopyGroup, embed: 0.02 * S }
                );
            }
        }
        solarFrameGeo.dispose(); solarCellGeo.dispose();

        const tickerX = hasAdLightbox ? -0.42 * S : 0;
        const tickerY = L.roofY - 0.28 * S;
        const tickerZ = L.roofCenterZ + L.roofD * 0.36;
        const tickerBox = markNamedPart(makeMesh(
            'arrival_led_ticker',
            bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.24 * S, 0.11 * S, 0.022 * S, 2, L.smooth)),
            matDark
        ));
        tickerBox.position.set(tickerX, tickerY, tickerZ);
        canopyGroup.add(tickerBox);

        mountSurfaceDecal('arrival_ticker_screen', tickerBox, matTickerDecal, [0.84 * S, 0.17 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: canopyGroup
        });
        for (const dx of [-0.34 * S, 0.34 * S]) {
            makeStrutBetween(
                `ticker_hanger_${dx > 0 ? 'r' : 'l'}`,
                [tickerX + dx, L.roofY - L.roofThick * 0.4, tickerZ],
                [tickerX + dx, tickerY + 0.10 * S, tickerZ],
                0.018 * S,
                matTrim,
                { parent: canopyGroup, embed: 0.02 * S }
            );
        }

        const binX = -L.frameW * 0.44 - 0.22 * S;
        const binZ = L.rearZ + 0.18 * S;
        const binBody = markNamedPart(makeMesh(
            'street_trash_bin',
            makeRoundedBox(0.38 * S, 0.72 * S, 0.36 * S, 0.05 * S, 2, L.smooth, 0.94),
            matDark
        ));
        binBody.position.set(binX, L.plinthH + 0.35 * S, binZ);
        const binHood = makeMesh(
            'trash_bin_hood',
            makeRoundedBox(0.42 * S, 0.16 * S, 0.40 * S, 0.04 * S, 2, L.smooth),
            matAccent
        );
        binHood.position.set(binX, L.plinthH + 0.76 * S, binZ);
        plinthGroup.add(binBody, binHood);

        const bollardGeo = new THREE.CylinderGeometry(L.rBollard, L.rBollard * 1.12, 0.68 * S, 10);
        const ringGeo = new THREE.CylinderGeometry(L.rBollard * 1.06, L.rBollard * 1.06, 0.07 * S, 10);
        const bolXs = [L.plinthW * 0.5 - 0.24 * S];
        if (!hasAdLightbox) bolXs.push(-L.plinthW * 0.5 + 0.24 * S);
        for (const [bi, bx] of bolXs.entries()) {
            const bz = L.plinthD * 0.5 - 0.24 * S;
            const bol = makeMesh(`curb_bollard_${bi + 1}`, bollardGeo, matFrame);
            bol.position.set(bx, L.plinthH + 0.33 * S, bz);
            const ring = makeMesh(`bollard_glow_ring_${bi + 1}`, ringGeo, matGlow, false);
            ring.position.set(bx, L.plinthH + 0.54 * S, bz);
            plinthGroup.add(bol, ring);
        }
        bollardGeo.dispose(); ringGeo.dispose();
    }

    addSocket('seat_point_1', animGroup, [L.benchCenterX - 0.40 * S, L.seatTopY, L.benchZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('seat_point_2', animGroup, [L.benchCenterX + 0.40 * S, L.seatTopY, L.benchZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.roofTopY + (hasTransitAmenities ? 0.24 * S : 0.02 * S), L.roofCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.mapX, L.mapY, L.rearZ + 0.09 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(plinthGroup, { name: 'col_shelter_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(backWallGroup, { name: 'col_shelter_backwall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(canopyGroup, { name: 'col_shelter_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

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