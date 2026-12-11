// Asset: subway_entrance_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Street-level urban transit pavilion with U-shaped stairwell parapet, recessed steps,
// cantilevered skylight canopy, integrated ticket kiosk, and illuminated metro totem pylon.

export const meta = {
    id: 'subway_entrance_kiosk',
    name: 'Subway Entrance Kiosk',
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
    affordances: ['placeable_floor', 'night_signage', 'customizable_colorway'],
    sceneTags: ['subway', 'metro', 'kiosk', 'transit', 'signage', 'urban', 'city', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    socketDescriptions: {
        top_stack: 'Canopy roof center for rooftop signage, antennas, or status beacons',
        slot_1: 'Ticket kiosk counter ledge for metro cards, pamphlets, or small props',
        wall_mount: 'Front header fascia mount for directional transit signs or cameras'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'metro_blue',
            options: ['metro_blue', 'tokyo_emerald', 'london_crimson']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        kioskWidth: {
            type: 'number',
            group: 'proportion',
            default: 3.2,
            min: 2.6,
            max: 3.8,
            step: 0.2
        },
        canopyStyle: {
            type: 'select',
            group: 'structure',
            default: 'curved_glass',
            options: ['curved_glass', 'flat_modern']
        },
        hasTotemAndBollards: {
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
            label: 'Metro Blue Glass Pavilion',
            values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 3.2, canopyStyle: 'curved_glass', hasTotemAndBollards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Modern Entry',
            values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 2.6, canopyStyle: 'flat_modern', hasTotemAndBollards: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Station',
            values: { colorway: 'london_crimson', accentColor: '', kioskWidth: 3.8, canopyStyle: 'curved_glass', hasTotemAndBollards: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Commuter Hub',
            values: { colorway: 'tokyo_emerald', accentColor: '#00E5FF', kioskWidth: 3.2, canopyStyle: 'flat_modern', hasTotemAndBollards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Crimson Vault',
            values: { colorway: 'london_crimson', accentColor: '#FF9E2C', kioskWidth: 3.4, canopyStyle: 'curved_glass', hasTotemAndBollards: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'metro_ticket_turnstile',
        'urban_bus_shelter_sign',
        'illuminated_street_lamp',
        'digital_city_wayfinder'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_blue', 'tokyo_emerald', 'london_crimson'], 'metro_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kioskWidth = clamp(options.kioskWidth, 2.6, 3.8, 3.2);
    const canopyStyle = pick(options.canopyStyle, ['curved_glass', 'flat_modern'], 'curved_glass');
    const hasTotemAndBollards = options.hasTotemAndBollards !== undefined ? Boolean(options.hasTotemAndBollards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, kioskWidth, canopyStyle, hasTotemAndBollards, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_blue:     { frame: '#275DAD', trim: '#F4C430', concrete: '#8A929B', dark: '#2A3038', steel: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF', lineLabel: 'LINE M1', badgeBg: '#1B4380' },
        tokyo_emerald:  { frame: '#2E7D5B', trim: '#FF9E2C', concrete: '#92989E', dark: '#262C33', steel: '#C2CCD6', glass: '#9CE3D8', glow: '#39FF9A', lineLabel: 'LINE E4', badgeBg: '#1C543C' },
        london_crimson: { frame: '#B5333E', trim: '#E6B84C', concrete: '#8E8A84', dark: '#2B282A', steel: '#BDC5CE', glass: '#A2CFE8', glow: '#FF9E2C', lineLabel: 'LINE C2', badgeBg: '#7A1E27' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        kioskW: kioskWidth * S,
        kioskD: 2.75 * S,
        plinthW: (kioskWidth + 0.96) * S,
        plinthH: 0.16 * S,
        plinthD: 3.45 * S,
        parapetH: 0.92 * S,
        parapetThick: 0.15 * S,
        colSize: 0.18 * S,
        colH: 2.72 * S,
        canopyW: (kioskWidth + 0.56) * S,
        canopyD: 3.18 * S,
        canopyH: 0.26 * S,
        archRise: 0.36 * S,
        totemH: 3.58 * S,
        boothW: 0.62 * S,
        boothH: 1.66 * S,
        boothD: 0.52 * S,
        hasTotemAndBollards: hasTotemAndBollards ? 1 : 0
    });

    const smooth = roleProfile ? roleProfile.smoothness : 2.45;
    const matFrame = makeMat('mat_kiosk_frame', 'primary_surface', { color: pal.frame, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_kiosk_tactile', 'secondary_trim', { color: pal.trim, roughness: 0.54, metalness: 0.06 });
    const matConcrete = makeMat('mat_kiosk_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matDark = makeMat('mat_kiosk_tunnel', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.04 });
    const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHeaderSign = makeCanvasDecal('mat_kiosk_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.frame;
        ctx2d.beginPath();
        ctx2d.arc(76, h * 0.5, 42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M', 76, h * 0.53, 68);
        ctx2d.textAlign = 'left';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.fillText('METRO SUBWAY', 136, h * 0.44, w - 160);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(`${pal.lineLabel}  •  CENTRAL STATION`, 138, h * 0.78, w - 164);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matTicketScreen = makeCanvasDecal('mat_kiosk_ticket_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(12, 12, w - 24, 54);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TICKETS & PASS', w * 0.5, 40, w - 36);
        const btnColors = [pal.frame, '#2E8B57', pal.trim];
        const btnLabels = ['SINGLE RIDE', 'DAY PASS', 'TOP UP CARD'];
        for (let i = 0; i < 3; i++) {
            const by = 86 + i * 74;
            ctx2d.fillStyle = btnColors[i];
            ctx2d.fillRect(24, by, w - 48, 56);
            ctx2d.fillStyle = i === 2 ? '#1A1E24' : '#FFF6E5';
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText(btnLabels[i], w * 0.5, by + 29, w - 68);
        }
        ctx2d.fillStyle = '#243040';
        ctx2d.fillRect(24, 318, w - 48, 46);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('TAP CARD BELOW', w * 0.5, 342, w - 64);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#9ED8FF', dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matRouteMap = makeCanvasDecal('mat_kiosk_route_map', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2EFE8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D2430';
        ctx2d.fillRect(0, 0, w, 46);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO NETWORK MAP', 20, 24, w - 40);
        const lines = [
            { c: '#275DAD', pts: [[48, 130], [180, 130], [280, 88], [456, 88]] },
            { c: '#C93B4B', pts: [[64, 210], [180, 130], [320, 185], [456, 185]] },
            { c: '#2E8B57', pts: [[130, 74], [240, 160], [380, 128], [448, 128]] }
        ];
        for (const ln of lines) {
            ctx2d.strokeStyle = ln.c;
            ctx2d.lineWidth = 10;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            ctx2d.beginPath();
            ln.pts.forEach((pt, idx) => { if (idx === 0) ctx2d.moveTo(pt[0], pt[1]); else ctx2d.lineTo(pt[0], pt[1]); });
            ctx2d.stroke();
            for (const pt of ln.pts) {
                ctx2d.fillStyle = '#FFFFFF';
                ctx2d.beginPath();
                ctx2d.arc(pt[0], pt[1], 7, 0, Math.PI * 2);
                ctx2d.fill();
                ctx2d.strokeStyle = '#1D2430';
                ctx2d.lineWidth = 3;
                ctx2d.stroke();
            }
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.24, metalness: 0.04,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.85
    });

    const matTotemBadge = makeCanvasDecal('mat_kiosk_totem_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M', w * 0.5, h * 0.54, w * 0.66);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kiosk_frame) matByName.mat_kiosk_frame.color.set(p.frame);
        if (matByName.mat_kiosk_tactile) matByName.mat_kiosk_tactile.color.set(p.trim);
        if (matByName.mat_kiosk_concrete) matByName.mat_kiosk_concrete.color.set(p.concrete);
        if (matByName.mat_kiosk_glass) matByName.mat_kiosk_glass.color.set(p.glass);
        if (matByName.mat_kiosk_glow) {
            matByName.mat_kiosk_glow.color.set(g);
            setDayEmissive(matByName.mat_kiosk_glow, g, 0.28);
            setNightEmissive(matByName.mat_kiosk_glow, g, 1.55);
        }
        if (matByName.mat_kiosk_header_sign) {
            setDayEmissive(matByName.mat_kiosk_header_sign, '#FFFFFF', 0.20);
            setNightEmissive(matByName.mat_kiosk_header_sign, g, 1.10);
        }
        if (matByName.mat_kiosk_ticket_ui) {
            setDayEmissive(matByName.mat_kiosk_ticket_ui, '#9ED8FF', 0.24);
            setNightEmissive(matByName.mat_kiosk_ticket_ui, g, 1.05);
        }
        if (matByName.mat_kiosk_totem_badge) {
            setDayEmissive(matByName.mat_kiosk_totem_badge, '#FFFFFF', 0.16);
            setNightEmissive(matByName.mat_kiosk_totem_badge, g, 0.95);
        }
    });

    // 1. Sidewalk Curb Plinth + Recessed Stairwell Apron
    const plinth = markNamedPart(makeMesh(
        'kiosk_sidewalk_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.05 * S, 2, smooth),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorY = L.plinthH;
    const innerHalfW = L.kioskW * 0.5 - L.parapetThick;
    const rearWallZ = -L.kioskD * 0.5 + L.parapetThick * 0.5;
    const frontWallZ = L.kioskD * 0.5 - L.parapetThick * 0.5;

    // Tactile warning strip at front entry landing
    const tactileStrip = markNamedPart(makeMesh(
        'kiosk_tactile_strip',
        makeRoundedBox(innerHalfW * 1.92, 0.022 * S, 0.26 * S, 0.008 * S, 1, 2.5),
        matTrim
    ));
    tactileStrip.position.set(0, floorY + 0.006 * S, frontWallZ + 0.06 * S);
    animGroup.add(tactileStrip);

    // 2. U-Shaped Parapet Walls + Stepped Coping Rails + Glass Windbreaks
    const sideWallLen = L.kioskD - L.parapetThick;
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetThick, L.parapetH, sideWallLen, 0.026 * S, 2, smooth));
    const sideCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetThick + 0.044 * S, 0.065 * S, sideWallLen + 0.04 * S, 0.018 * S, 1, 2.5));
    const sideGlassGeo = makeRoundedBox(0.032 * S, 0.54 * S, sideWallLen - 0.36 * S, 0.008 * S, 1, 2.5);
    const sideTopRailGeo = makeRoundedBox(0.064 * S, 0.045 * S, sideWallLen - 0.24 * S, 0.012 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.kioskW * 0.5 - L.parapetThick * 0.5);
        const wall = markNamedPart(makeMesh(`kiosk_parapet_${tag}`, sideWallGeo, matConcrete));
        wall.position.set(wx, floorY + L.parapetH * 0.5 - 0.018 * S, 0.04 * S);
        animGroup.add(wall);

        const cap = makeMesh(`kiosk_parapet_cap_${tag}`, sideCapGeo, matFrame);
        cap.position.set(wx, floorY + L.parapetH + 0.014 * S, 0.04 * S);
        animGroup.add(cap);

        const glass = makeMesh(`kiosk_windbreak_glass_${tag}`, sideGlassGeo, matGlass, false);
        glass.position.set(wx, floorY + L.parapetH + 0.31 * S, 0.04 * S);
        animGroup.add(glass);

        const rail = makeMesh(`kiosk_windbreak_rail_${tag}`, sideTopRailGeo, matSteel);
        rail.position.set(wx, floorY + L.parapetH + 0.59 * S, 0.04 * S);
        animGroup.add(rail);
    }
    sideWallGeo.dispose(); sideCapGeo.dispose(); sideGlassGeo.dispose(); sideTopRailGeo.dispose();

    const rearWall = markNamedPart(makeMesh(
        'kiosk_parapet_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW - 0.02 * S, L.parapetH + 0.62 * S, L.parapetThick + 0.02 * S, 0.03 * S, 2, smooth)),
        matConcrete
    ));
    rearWall.position.set(0, floorY + (L.parapetH + 0.62 * S) * 0.5 - 0.018 * S, rearWallZ);
    animGroup.add(rearWall);

    const rearCap = makeMesh(
        'kiosk_rear_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.06 * S, 0.072 * S, L.parapetThick + 0.06 * S, 0.018 * S, 1, 2.5)),
        matFrame
    );
    rearCap.position.set(0, floorY + L.parapetH + 0.62 * S, rearWallZ);
    animGroup.add(rearCap);

    // Rear Illuminated City Transit Map Lightbox (Back-3/4 Polish)
    const rearMapBox = markNamedPart(makeMesh(
        'kiosk_rear_map_lightbox',
        makeRecessedPanel(L.kioskW * 0.62, 0.88 * S, 0.14 * S, 0.075 * S, 0.055 * S, 0.018 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearMapBox.position.set(0, floorY + 0.94 * S, rearWallZ - L.parapetThick * 0.5 - 0.04 * S);
    animGroup.add(rearMapBox);

    mountSurfaceDecal('kiosk_rear_route_map_decal', rearMapBox, matRouteMap, [L.kioskW * 0.52, 0.72 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 3. Recessed Subway Tunnel Mouth & Stepped Descending Stairs + Central Handrail
    const tunnelMouth = markNamedPart(makeMesh(
        'kiosk_tunnel_portal',
        makeRecessedPanel(innerHalfW * 1.88, 1.06 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S),
        matDark
    ));
    tunnelMouth.position.set(0, floorY + 0.52 * S, rearWallZ + L.parapetThick * 0.5 + 0.08 * S);
    animGroup.add(tunnelMouth);

    const stepCount = 4;
    const stairW = innerHalfW * 1.90;
    const stairDepthTotal = L.kioskD - 0.78 * S;
    const stepD = stairDepthTotal / stepCount;
    for (let i = 0; i < stepCount; i++) {
        const stepH = (0.08 + (stepCount - 1 - i) * 0.065) * S;
        const stepZ = frontWallZ - 0.34 * S - i * stepD;
        const tread = makeMesh(
            `kiosk_stair_step_${i + 1}`,
            makeRoundedBox(stairW - i * 0.008 * S, stepH, stepD - 0.012 * S, 0.014 * S, 1, 2.5),
            i % 2 === 0 ? matConcrete : matDark
        );
        tread.position.set(0, floorY + stepH * 0.5 - 0.015 * S, stepZ);
        animGroup.add(tread);

        const nosing = makeMesh(
            `kiosk_stair_nosing_${i + 1}`,
            makeRoundedBox(stairW - 0.04 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.5),
            matTrim
        );
        nosing.position.set(0, floorY + stepH - 0.012 * S, stepZ + stepD * 0.5 - 0.032 * S);
        animGroup.add(nosing);
    }

    // Center Stainless Steel Handrail + Stanchions
    const rRail = 0.028 * S;
    const railPts = [
        [0, floorY + 0.92 * S, frontWallZ - 0.16 * S],
        [0, floorY + 0.88 * S, frontWallZ - 0.65 * S],
        [0, floorY + 0.64 * S, rearWallZ + 0.42 * S]
    ];
    const centerRail = markNamedPart(makeMesh(
        'kiosk_center_handrail',
        makeTaperedTube(railPts, rRail, 14, 10, { capEnds: true }),
        matSteel
    ));
    animGroup.add(centerRail);
    makeStrutBetween('kiosk_rail_post_front', [0, floorY + 0.18 * S, frontWallZ - 0.30 * S], [0, floorY + 0.90 * S, frontWallZ - 0.30 * S], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('kiosk_rail_post_rear', [0, floorY + 0.02 * S, rearWallZ + 0.52 * S], [0, floorY + 0.66 * S, rearWallZ + 0.52 * S], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // 4. Four Structural Columns with Stepped Base Flanges & Rear Drainage Downspouts
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSize, L.colH, L.colSize, 0.028 * S, 2, smooth));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSize + 0.09 * S, 0.09 * S, L.colSize + 0.09 * S, 0.018 * S, 1, 2.5));
    const colY = floorY + L.colH * 0.5 - 0.02 * S;
    const colPositions = [
        ['fl', L.kioskW * 0.5 - L.parapetThick * 0.5, frontWallZ - 0.04 * S],
        ['fr', -(L.kioskW * 0.5 - L.parapetThick * 0.5), frontWallZ - 0.04 * S],
        ['bl', L.kioskW * 0.5 - L.parapetThick * 0.5, rearWallZ + 0.02 * S],
        ['br', -(L.kioskW * 0.5 - L.parapetThick * 0.5), rearWallZ + 0.02 * S]
    ];
    for (const [cid, cx, cz] of colPositions) {
        const col = markNamedPart(makeMesh(`kiosk_column_${cid}`, colGeo, matFrame));
        col.position.set(cx, colY, cz);
        animGroup.add(col);

        const flg = makeMesh(`kiosk_col_flange_${cid}`, flangeGeo, matSteel);
        flg.position.set(cx, floorY + 0.03 * S, cz);
        animGroup.add(flg);
    }
    colGeo.dispose(); flangeGeo.dispose();

    // Rear downspouts hugging rear columns (Back-3/4 Detail)
    for (const sx of [-1, 1]) {
        const dx = sx * (L.kioskW * 0.5 + 0.03 * S);
        const pipePts = [
            [dx, floorY + L.colH - 0.06 * S, rearWallZ - 0.02 * S],
            [dx, floorY + 0.24 * S, rearWallZ - 0.02 * S],
            [dx, floorY + 0.10 * S, rearWallZ - 0.14 * S]
        ];
        const pipe = makeMesh(`kiosk_downspout_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.028 * S, 12, 8, { capEnds: true }), matSteel);
        animGroup.add(pipe);
    }

    // 5. Canopy Roof Structure (Structure Knob: curved_glass vs flat_modern)
    const canopyBaseY = floorY + L.colH - 0.04 * S;
    const fasciaFrame = markNamedPart(makeMesh(
        'kiosk_canopy_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.042 * S, 2, smooth)),
        matFrame
    ));
    fasciaFrame.position.set(0, canopyBaseY + L.canopyH * 0.5, 0.08 * S);
    animGroup.add(fasciaFrame);

    // Front Glowing LED Accent Strip under Fascia
    const ledStrip = makeMesh(
        'kiosk_canopy_led_strip',
        makeRoundedBox(L.canopyW - 0.24 * S, 0.042 * S, 0.055 * S, 0.012 * S, 1, 2.5),
        matGlow,
        false
    );
    ledStrip.position.set(0, canopyBaseY + 0.032 * S, 0.08 * S + L.canopyD * 0.5 + 0.012 * S);
    animGroup.add(ledStrip);

    // Front Illuminated METRO Header Signbox
    const headerW = L.canopyW * 0.78;
    const headerH = 0.52 * S;
    const headerBox = markNamedPart(makeMesh(
        'kiosk_front_header_box',
        makeRecessedPanel(headerW, headerH, 0.22 * S, 0.055 * S, 0.065 * S, 0.022 * S),
        matDark
    ));
    headerBox.position.set(0, canopyBaseY + L.canopyH + headerH * 0.5 - 0.04 * S, 0.08 * S + L.canopyD * 0.5 - 0.06 * S);
    animGroup.add(headerBox);

    mountSurfaceDecal('kiosk_metro_header_decal', headerBox, matHeaderSign, [headerW - 0.14 * S, headerH - 0.13 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Diagonal Under-Canopy Steel Gusset Braces
    for (const sx of [-1, 1]) {
        const bx = sx * (L.kioskW * 0.5 - L.parapetThick * 0.5);
        makeStrutBetween(`kiosk_canopy_brace_${sx > 0 ? 'l' : 'r'}`, [bx, canopyBaseY - 0.48 * S, frontWallZ - 0.04 * S], [bx, canopyBaseY + 0.02 * S, frontWallZ + 0.42 * S], 0.036 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
    }

    let roofTopY = canopyBaseY + L.canopyH;

    if (canopyStyle === 'curved_glass') {
        // Vaulted Arch Steel Ribs + Translucent Glass Skylight Canopy
        const halfSpan = L.canopyW * 0.44;
        const archPts = [[-halfSpan, 0]];
        for (let k = 0; k <= 8; k++) {
            const u = -1 + (k / 8) * 2;
            const ax = u * halfSpan;
            const ay = (1 - u * u) * L.archRise + 0.08 * S;
            archPts.push([ax, ay]);
        }
        archPts.push([halfSpan, 0]);
        const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.09 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.015 * S }));
        const ribZs = [-L.canopyD * 0.34, 0.08 * S, L.canopyD * 0.36];
        for (let ri = 0; ri < ribZs.length; ri++) {
            const rib = makeMesh(`kiosk_vault_rib_${ri + 1}`, ribGeo, matSteel);
            rib.position.set(0, roofTopY - 0.02 * S, ribZs[ri]);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const skylightGlass = markNamedPart(makeMesh(
            'kiosk_vault_skylight',
            makeRoundedBox(L.canopyW * 0.84, 0.14 * S, L.canopyD * 0.78, 0.06 * S, 2, 2.2),
            matGlass,
            false
        ));
        skylightGlass.position.set(0, roofTopY + L.archRise * 0.62, 0.06 * S);
        animGroup.add(skylightGlass);

        const ridgeSpine = makeMesh(
            'kiosk_vault_ridge_spine',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, L.canopyD * 0.84, 0.024 * S, 1, 2.5)),
            matFrame
        );
        ridgeSpine.position.set(0, roofTopY + L.archRise + 0.06 * S, 0.06 * S);
        animGroup.add(ridgeSpine);
        roofTopY = roofTopY + L.archRise + 0.12 * S;
    } else {
        // Flat Modern Architectural Louver Canopy + Rooftop Service Unit
        const louverCount = 6;
        const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW * 0.86, 0.075 * S, 0.18 * S, 0.016 * S, 1, 2.5));
        for (let li = 0; li < louverCount; li++) {
            const lz = -L.canopyD * 0.32 + (li / (louverCount - 1)) * (L.canopyD * 0.66);
            const slat = makeMesh(`kiosk_roof_louver_${li + 1}`, louverGeo, matSteel);
            slat.position.set(0, roofTopY + 0.055 * S, lz);
            slat.rotation.x = 0.24;
            animGroup.add(slat);
        }
        louverGeo.dispose();

        const hvacUnit = markNamedPart(makeMesh(
            'kiosk_roof_service_box',
            makeRecessedPanel(0.76 * S, 0.26 * S, 0.64 * S, 0.06 * S, 0.05 * S, 0.02 * S, { upAxis: '+y' }),
            matDark
        ));
        hvacUnit.position.set(-L.canopyW * 0.22, roofTopY + 0.14 * S, -L.canopyD * 0.16);
        animGroup.add(hvacUnit);
        roofTopY = roofTopY + 0.26 * S;
    }

    // 6. Hero Asymmetric Accent #1: Integrated Ticket & Info Kiosk Booth (Right Flank -X)
    const boothX = -(L.kioskW * 0.5 + L.boothW * 0.5 - 0.06 * S);
    const boothZ = frontWallZ - 0.34 * S;
    const ticketBooth = markNamedPart(makeMesh(
        'kiosk_ticket_machine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.boothH, L.boothD, 0.042 * S, 2, smooth)),
        matFrame
    ));
    ticketBooth.position.set(boothX, floorY + L.boothH * 0.5 - 0.02 * S, boothZ);
    animGroup.add(ticketBooth);

    const screenRecess = makeMesh(
        'kiosk_ticket_screen_bezel',
        makeRecessedPanel(L.boothW * 0.78, 0.72 * S, 0.09 * S, 0.045 * S, 0.04 * S, 0.012 * S),
        matDark
    );
    screenRecess.position.set(boothX, floorY + 1.14 * S, boothZ + L.boothD * 0.5 + 0.012 * S);
    animGroup.add(screenRecess);

    mountSurfaceDecal('kiosk_ticket_ui_decal', screenRecess, matTicketScreen, [L.boothW * 0.66, 0.60 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.04 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const counterLedge = makeMesh(
        'kiosk_ticket_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.04 * S, 0.065 * S, 0.18 * S, 0.016 * S, 1, 2.5)),
        matSteel
    );
    counterLedge.position.set(boothX, floorY + 0.70 * S, boothZ + L.boothD * 0.5 + 0.07 * S);
    animGroup.add(counterLedge);

    const cardPad = makeMesh(
        'kiosk_nfc_tap_pad',
        makeRoundedBox(0.14 * S, 0.024 * S, 0.12 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    cardPad.position.set(boothX + 0.14 * S, floorY + 0.742 * S, boothZ + L.boothD * 0.5 + 0.075 * S);
    animGroup.add(cardPad);

    const boothVisor = makeMesh(
        'kiosk_ticket_visor',
        makeRoundedBox(L.boothW + 0.08 * S, 0.06 * S, 0.28 * S, 0.016 * S, 1, 2.5),
        matDark
    );
    boothVisor.position.set(boothX, floorY + L.boothH - 0.02 * S, boothZ + L.boothD * 0.5 + 0.06 * S);
    boothVisor.rotation.x = 0.20;
    animGroup.add(boothVisor);

    // 7. Hero Asymmetric Accent #2 (Structure Knob): Illuminated Metro Totem Pylon + Sidewalk Bollards
    if (hasTotemAndBollards) {
        const totemX = L.kioskW * 0.5 + 0.24 * S;
        const totemZ = frontWallZ + 0.08 * S;
        const totemBase = makeMesh(
            'kiosk_totem_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.32 * S, 0.04 * S, 1, 2.5)),
            matDark
        );
        totemBase.position.set(totemX, floorY + 0.15 * S, totemZ);
        animGroup.add(totemBase);

        const totemShaft = markNamedPart(makeMesh(
            'kiosk_totem_pylon',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.totemH, 0.20 * S, 0.036 * S, 2, smooth, 0.86)),
            matFrame
        ));
        totemShaft.position.set(totemX, floorY + L.totemH * 0.5, totemZ);
        animGroup.add(totemShaft);

        const rGlobe = 0.22 * S;
        const totemNeck = makeMesh(
            'kiosk_totem_collar',
            new THREE.CylinderGeometry(0.11 * S, 0.13 * S, 0.12 * S, 12),
            matSteel
        );
        totemNeck.position.set(totemX, floorY + L.totemH + 0.04 * S, totemZ);
        animGroup.add(totemNeck);

        const totemGlobe = markNamedPart(makeMesh(
            'kiosk_totem_beacon_globe',
            new THREE.SphereGeometry(rGlobe, 14, 10),
            matGlow,
            false
        ));
        totemGlobe.position.set(totemX, floorY + L.totemH + 0.08 * S + rGlobe * 0.85, totemZ);
        animGroup.add(totemGlobe);

        const rBadge = 0.26 * S;
        const badgeDiscGeo = new THREE.CylinderGeometry(rBadge, rBadge, 0.09 * S, 18);
        badgeDiscGeo.rotateX(Math.PI * 0.5);
        const badgeDisc = markNamedPart(makeMesh('kiosk_totem_medallion', badgeDiscGeo, matSteel));
        badgeDisc.position.set(totemX, floorY + L.totemH * 0.72, totemZ + 0.12 * S);
        animGroup.add(badgeDisc);
        badgeDiscGeo.dispose();

        mountSurfaceDecal('kiosk_totem_m_badge', badgeDisc, matTotemBadge, [rBadge * 1.76, rBadge * 1.76], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Protective Sidewalk Safety Bollards along front apron
        const rBollard = 0.068 * S;
        const bollardH = 0.68 * S;
        const bolBodyGeo = new THREE.CylinderGeometry(rBollard * 0.92, rBollard, bollardH, 10);
        const bolRingGeo = new THREE.CylinderGeometry(rBollard + 0.008 * S, rBollard + 0.008 * S, 0.08 * S, 10);
        const bollardXs = [-L.kioskW * 0.44, 0, L.kioskW * 0.44];
        const bollardZ = L.plinthD * 0.5 - 0.18 * S;
        for (let bi = 0; bi < bollardXs.length; bi++) {
            const bx = bollardXs[bi];
            const bol = makeMesh(`kiosk_bollard_${bi + 1}`, bolBodyGeo, matDark);
            bol.position.set(bx, floorY + bollardH * 0.5 - 0.018 * S, bollardZ);
            animGroup.add(bol);

            const ring = makeMesh(`kiosk_bollard_band_${bi + 1}`, bolRingGeo, matTrim);
            ring.position.set(bx, floorY + bollardH * 0.78, bollardZ);
            animGroup.add(ring);
        }
        bolBodyGeo.dispose(); bolRingGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('top_stack', animGroup, [0, roofTopY + 0.02 * S, 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('slot_1', animGroup, [boothX - 0.08 * S, floorY + 0.735 * S, boothZ + L.boothD * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('wall_mount', animGroup, [0, canopyBaseY + L.canopyH + 0.22 * S, 0.08 * S + L.canopyD * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, {
        name: 'col_subway_kiosk_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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