// Asset: subway_entrance | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Urban Metro Stairwell Pavilion: Recessed 5-Step Descent, Vaulted/Flat Canopy, Iconic Globe Lamps & Transit Totem
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'subway_entrance',
    name: 'Urban Subway Entrance',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['subway', 'metro', 'entrance', 'station', 'urban', 'city', 'transit', 'building', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_emerald', options: ['metro_emerald', 'civic_slate', 'neon_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairWidth: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.3 },
        canopyStyle: { type: 'select', group: 'structure', default: 'arched_glass', options: ['arched_glass', 'flat_modern', 'open_rail'] },
        hasTransitTotem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Metro Pavilion',
            values: { colorway: 'metro_emerald', accentColor: '', stairWidth: 3.0, canopyStyle: 'arched_glass', hasTransitTotem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Stairwell',
            values: { colorway: 'metro_emerald', accentColor: '', stairWidth: 2.4, canopyStyle: 'open_rail', hasTransitTotem: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Civic Concourse',
            values: { colorway: 'civic_slate', accentColor: '', stairWidth: 3.6, canopyStyle: 'arched_glass', hasTransitTotem: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Neon Midnight Station',
            values: { colorway: 'neon_transit', accentColor: '#00E5FF', stairWidth: 3.0, canopyStyle: 'flat_modern', hasTransitTotem: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Modern Flat Overhang',
            values: { colorway: 'civic_slate', accentColor: '#FF9E2C', stairWidth: 3.3, canopyStyle: 'flat_modern', hasTransitTotem: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['metro_ticket_kiosk', 'urban_street_lamp', 'city_bus_shelter', 'subway_turnstile_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeLoftSurface, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_emerald', 'civic_slate', 'neon_transit'], 'metro_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairWidth = clamp(options.stairWidth, 2.4, 3.6, 3.0);
    const canopyStyle = pick(options.canopyStyle, ['arched_glass', 'flat_modern', 'open_rail'], 'arched_glass');
    const hasTransitTotem = options.hasTransitTotem !== undefined ? Boolean(options.hasTransitTotem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stairWidth, canopyStyle, hasTransitTotem, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

    const PALETTES = {
        metro_emerald: {
            stone: '#8B9098', concrete: '#B4B9C0', iron: '#235A43', steel: '#B8C4D0',
            trim: '#F0B429', glass: '#9AD8F0', signBg: '#163D2E', glow: '#FFBE55'
        },
        civic_slate: {
            stone: '#6D7480', concrete: '#A8B0BA', iron: '#343D4B', steel: '#C2CDD8',
            trim: '#E89B2D', glass: '#8FD3F4', signBg: '#1E2D44', glow: '#FFE194'
        },
        neon_transit: {
            stone: '#484E5A', concrete: '#6A717E', iron: '#232832', steel: '#9BA7B6',
            trim: '#E63956', glass: '#6EC8F5', signBg: '#131826', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = stairWidth * S;
    const bayD = 3.55 * S;
    const bayCenterZ = -0.22 * S;
    const stairFrontZ = bayCenterZ + bayD * 0.5;
    const stairRearZ = bayCenterZ - bayD * 0.5;
    const parapetThick = 0.30 * S;
    const plinthW = bayW + 2.30 * S;
    const plinthD = 5.35 * S;
    const plinthH = 0.42 * S;
    const parapetH = 0.92 * S;
    const colTopY = plinthH + 2.48 * S;
    const archRise = 0.78 * S;

    const L = strictLayout({
        S,
        plinthW, plinthD, plinthH, basePadH: 0.10 * S,
        bayW, bayD, bayCenterZ, stairFrontZ, stairRearZ,
        parapetThick, parapetH, copingH: 0.10 * S,
        railTopY: plinthH + parapetH + 0.38 * S,
        colTopY, archRise,
        headerY: plinthH + 2.34 * S,
        pierX: bayW * 0.5 + parapetThick * 0.5,
        stepCount: 5,
        rGlobe: 0.16 * S,
        rRib: 0.055 * S,
        rRail: 0.028 * S
    });

    const matStone = makeMat('mat_subway_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matConcrete = makeMat('mat_subway_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.85, metalness: 0.02 });
    const matIron = makeMat('mat_subway_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matSteel = makeMat('mat_subway_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_subway_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.08 });
    const matDark = makeMat('mat_subway_dark', 'primary_surface', { color: '#181C24', roughness: 0.90, metalness: 0.02 });
    const matFoliage = makeMat('mat_subway_foliage', 'primary_surface', { color: '#4B9B48', roughness: 0.82, metalness: 0.02 });
    const matGlass = makeMat('mat_subway_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_subway_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_subway_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(18, h - 28, w - 36, 10);
        const badges = [
            { x: 64, color: '#2F80ED', txt: 'M' },
            { x: 122, color: '#E53E3E', txt: '1' },
            { x: 174, color: '#38A169', txt: '4' }
        ];
        for (const b of badges) {
            ctx2d.beginPath();
            ctx2d.arc(b.x, h * 0.46, 22, 0, Math.PI * 2);
            ctx2d.fillStyle = b.color;
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(b.txt, b.x, h * 0.47, 36);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUBWAY', 216, h * 0.47, 270);
    }, {
        width: 512, height: 160, roughness: 0.34, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFF4DC', nightEmissiveIntensity: 0.72
    });

    const totemBadgeMat = makeCanvasDecal('mat_subway_totem_badge', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = pal.signBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 138px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M', cx, cy + 6, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.10,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const mapDecalMat = makeCanvasDecal('mat_subway_map_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F6F9';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, 64);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO NETWORK', w * 0.5, 34, w - 40);
        const lines = [
            { color: '#2F80ED', pts: [[56, 120], [190, 210], [340, 210], [456, 330]] },
            { color: '#E53E3E', pts: [[70, 420], [190, 310], [310, 310], [440, 140]] },
            { color: '#38A169', pts: [[250, 96], [250, 446]] },
            { color: '#F0B429', pts: [[84, 260], [428, 260]] }
        ];
        for (const ln of lines) {
            ctx2d.strokeStyle = ln.color;
            ctx2d.lineWidth = 12;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            ctx2d.beginPath();
            ln.pts.forEach((pt, idx) => (idx === 0 ? ctx2d.moveTo(pt[0], pt[1]) : ctx2d.lineTo(pt[0], pt[1])));
            ctx2d.stroke();
        }
        for (const [sx, sy] of [[190, 210], [250, 210], [250, 260], [250, 310], [310, 310], [340, 210]]) {
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.strokeStyle = '#1E2530';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.arc(sx, sy, 10, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, roughness: 0.30, metalness: 0.04,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#EBF4FF', nightEmissiveIntensity: 0.62
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_subway_stone) matByName.mat_subway_stone.color.set(p.stone);
        if (matByName.mat_subway_concrete) matByName.mat_subway_concrete.color.set(p.concrete);
        if (matByName.mat_subway_iron) matByName.mat_subway_iron.color.set(p.iron);
        if (matByName.mat_subway_steel) matByName.mat_subway_steel.color.set(p.steel);
        if (matByName.mat_subway_trim) matByName.mat_subway_trim.color.set(p.trim);
        if (matByName.mat_subway_glass) matByName.mat_subway_glass.color.set(p.glass);
        if (matByName.mat_subway_glow) {
            matByName.mat_subway_glow.color.set(g);
            setDayEmissive(matByName.mat_subway_glow, g, 0.28);
            setNightEmissive(matByName.mat_subway_glow, g, 1.50);
        }
    });

    // 1. Stepped Diorama Sidewalk Plinth Framing the Sunken Stairwell
    const basePad = markNamedPart(makeMesh('subway_base_pad', makeRoundedBox(L.plinthW + 0.12 * S, L.basePadH, L.plinthD + 0.12 * S, 0.03 * S, 2, smooth), matStone));
    basePad.position.set(0, L.basePadH * 0.5, 0);
    animGroup.add(basePad);

    const deckH = L.plinthH - L.basePadH + 0.015 * S;
    const deckMidY = L.basePadH - 0.015 * S + deckH * 0.5;
    const frontApronD = L.plinthD * 0.5 - L.stairFrontZ;
    const frontApron = markNamedPart(makeMesh('subway_front_apron', makeRoundedBox(L.plinthW, deckH, frontApronD, 0.03 * S, 2, smooth), matConcrete));
    frontApron.position.set(0, deckMidY, L.stairFrontZ + frontApronD * 0.5);
    animGroup.add(frontApron);

    const rearDeckD = L.stairRearZ - (-L.plinthD * 0.5);
    const rearDeck = markNamedPart(makeMesh('subway_rear_deck', makeRoundedBox(L.plinthW, deckH, rearDeckD, 0.03 * S, 2, smooth), matConcrete));
    rearDeck.position.set(0, deckMidY, -L.plinthD * 0.5 + rearDeckD * 0.5);
    animGroup.add(rearDeck);

    const sideDeckW = (L.plinthW - L.bayW) * 0.5;
    const sideDeckD = L.bayD - 0.016 * S;
    const sideDeckGeo = makeRoundedBox(sideDeckW, deckH - 0.008 * S, sideDeckD, 0.025 * S, 2, smooth);
    for (const sgn of [-1, 1]) {
        const sd = makeMesh(`subway_side_deck_${sgn > 0 ? 'l' : 'r'}`, sideDeckGeo, matConcrete);
        sd.position.set(sgn * (L.bayW * 0.5 + sideDeckW * 0.5), deckMidY - 0.004 * S, L.bayCenterZ);
        animGroup.add(sd);
    }
    sideDeckGeo.dispose();

    const tactileStrip = markNamedPart(makeMesh('subway_tactile_strip', makeRoundedBox(L.bayW * 0.94, 0.020 * S, 0.32 * S, 0.006 * S, 1, 2.6), matTrim));
    tactileStrip.position.set(0, L.plinthH + 0.008 * S, L.stairFrontZ + 0.28 * S);
    animGroup.add(tactileStrip);

    // 2. Descending 5-Step Staircase & Recessed Underground Tunnel Portal
    const stairStartZ = L.stairFrontZ - 0.06 * S;
    const stairEndZ = L.stairRearZ + 0.72 * S;
    const stepSpan = stairStartZ - stairEndZ;
    const stepRun = stepSpan / L.stepCount;
    const stepTopStart = L.plinthH - 0.04 * S;
    const stepTopEnd = L.basePadH + 0.04 * S;
    const stepDrop = (stepTopStart - stepTopEnd) / L.stepCount;
    const nosingGeo = makeRoundedBox(L.bayW - 0.08 * S, 0.018 * S, 0.045 * S, 0.005 * S, 1, 2.6);

    for (let i = 0; i < L.stepCount; i++) {
        const topY = stepTopStart - i * stepDrop;
        const hStep = topY - (L.basePadH - 0.015 * S);
        const zCenter = stairStartZ - (i + 0.5) * stepRun;
        const stepGeo = makeRoundedBox(L.bayW - 0.03 * S, hStep, stepRun - 0.010 * S, 0.014 * S, 1, smooth);
        const stepMesh = makeMesh(`subway_step_${i + 1}`, stepGeo, matStone);
        stepMesh.position.set(0, (L.basePadH - 0.015 * S) + hStep * 0.5, zCenter);
        animGroup.add(stepMesh);
        stepGeo.dispose();

        const nosing = makeMesh(`subway_step_nosing_${i + 1}`, nosingGeo, matTrim);
        nosing.position.set(0, topY + 0.006 * S, zCenter + stepRun * 0.44);
        animGroup.add(nosing);
    }
    nosingGeo.dispose();

    const railStartPt = [0, stepTopStart + 0.84 * S, stairStartZ - 0.14 * S];
    const railEndPt = [0, stepTopEnd + 0.84 * S, stairEndZ + 0.16 * S];
    markNamedPart(makeStrutBetween('subway_center_handrail', railStartPt, railEndPt, L.rRail, matSteel, { parent: animGroup, embed: 0.02 * S }));
    for (let p = 0; p < 3; p++) {
        const t = p / 2;
        const pz = railStartPt[2] + (railEndPt[2] - railStartPt[2]) * t;
        const pyTop = railStartPt[1] + (railEndPt[1] - railStartPt[1]) * t;
        const pyBot = stepTopStart - (stepTopStart - stepTopEnd) * t - 0.05 * S;
        makeStrutBetween(`subway_handrail_post_${p + 1}`, [0, pyBot, pz], [0, pyTop, pz], 0.024 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }

    const portalH = 1.62 * S;
    const portalFrame = markNamedPart(makeMesh('subway_tunnel_portal', makeRecessedPanel(L.bayW - 0.06 * S, portalH, 0.46 * S, 0.16 * S, 0.34 * S, 0.02 * S, { face: '+z' }), matStone));
    portalFrame.position.set(0, L.basePadH + portalH * 0.5 - 0.02 * S, L.stairRearZ + 0.25 * S);
    animGroup.add(portalFrame);

    const portalShadow = makeMesh('subway_portal_shadow', makeRoundedBox(L.bayW - 0.38 * S, portalH - 0.34 * S, 0.06 * S, 0.01 * S, 1, 2.5), matDark, false);
    portalShadow.position.set(0, L.basePadH + portalH * 0.5 - 0.02 * S, L.stairRearZ + 0.16 * S);
    animGroup.add(portalShadow);

    const tunnelLight = makeMesh('subway_tunnel_cove_light', makeRoundedBox(L.bayW - 0.54 * S, 0.07 * S, 0.09 * S, 0.018 * S, 1, 2.5), matGlow, false);
    tunnelLight.position.set(0, L.basePadH + portalH - 0.22 * S, L.stairRearZ + 0.34 * S);
    animGroup.add(tunnelLight);

    // 3. Perimeter Stone Parapet Walls, Coping Caps & Rear Utility Detail (back_34 polish)
    const wallBaseY = L.plinthH - 0.02 * S;
    const sideParapetGeo = makeRoundedBox(L.parapetThick, L.parapetH, L.bayD, 0.035 * S, 2, smooth);
    const sideCopingGeo = makeRoundedBox(L.parapetThick + 0.09 * S, L.copingH, L.bayD + 0.06 * S, 0.024 * S, 2, smooth);
    const parapetMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pw = markNamedPart(makeMesh(`subway_parapet_${tag}`, sideParapetGeo, matStone));
        pw.position.set(sgn * L.pierX, wallBaseY + L.parapetH * 0.5, L.bayCenterZ);
        const cap = makeMesh(`subway_coping_${tag}`, sideCopingGeo, matConcrete);
        cap.position.set(sgn * L.pierX, wallBaseY + L.parapetH + L.copingH * 0.5 - 0.01 * S, L.bayCenterZ);
        animGroup.add(pw, cap);
        parapetMeshes.push(pw);
    }
    sideParapetGeo.dispose();
    sideCopingGeo.dispose();

    const rearWallW = L.bayW + L.parapetThick * 2 + 0.06 * S;
    const rearWallH = Math.max(L.parapetH, portalH - (L.plinthH - L.basePadH) + 0.14 * S);
    const rearParapet = markNamedPart(makeMesh('subway_parapet_back', makeRoundedBox(rearWallW, rearWallH, L.parapetThick + 0.06 * S, 0.035 * S, 2, smooth), matStone));
    rearParapet.position.set(0, wallBaseY + rearWallH * 0.5, L.stairRearZ - L.parapetThick * 0.5);
    const rearCoping = makeMesh('subway_coping_back', makeRoundedBox(rearWallW + 0.10 * S, L.copingH, L.parapetThick + 0.16 * S, 0.024 * S, 2, smooth), matConcrete);
    rearCoping.position.set(0, wallBaseY + rearWallH + L.copingH * 0.5 - 0.01 * S, L.stairRearZ - L.parapetThick * 0.5);
    animGroup.add(rearParapet, rearCoping);
    parapetMeshes.push(rearParapet);

    const rearVentPanel = markNamedPart(makeMesh('subway_rear_vent_grate', makeRecessedPanel(1.18 * S, 0.58 * S, 0.10 * S, 0.07 * S, 0.06 * S, 0.014 * S, { face: '-z' }), matIron));
    rearVentPanel.position.set(0.45 * S, wallBaseY + rearWallH * 0.52, L.stairRearZ - L.parapetThick - 0.04 * S);
    animGroup.add(rearVentPanel);
    for (let s = 0; s < 4; s++) {
        const slat = makeMesh(`subway_rear_vent_slat_${s + 1}`, makeRoundedBox(0.98 * S, 0.032 * S, 0.05 * S, 0.006 * S, 1, 2.5), matSteel);
        slat.position.set(0.45 * S, wallBaseY + rearWallH * 0.52 - 0.15 * S + s * 0.10 * S, L.stairRearZ - L.parapetThick - 0.065 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }
    const rearServiceBox = makeMesh('subway_rear_service_box', makeRecessedPanel(0.54 * S, 0.68 * S, 0.11 * S, 0.05 * S, 0.05 * S, 0.012 * S, { face: '-z' }), matSteel);
    rearServiceBox.position.set(-0.75 * S, wallBaseY + rearWallH * 0.50, L.stairRearZ - L.parapetThick - 0.04 * S);
    animGroup.add(rearServiceBox);

    // 4. Cast-Iron Balustrades (Zero Floating Rails, Zero Co-Located Corner Newels)
    const railBaseY = wallBaseY + L.parapetH + L.copingH - 0.02 * S;
    const balH = L.railTopY - railBaseY;
    const sideRailLen = L.bayD - 0.36 * S;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.055 * S, sideRailLen, 0.012 * S, 1, 2.6));
    const balusterGeo = makeRoundedBox(0.034 * S, balH + 0.03 * S, 0.034 * S, 0.008 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const topRail = makeMesh(`subway_rail_top_${tag}`, sideRailGeo, matIron);
        topRail.position.set(sgn * L.pierX, L.railTopY, L.bayCenterZ - 0.04 * S);
        const lowRail = makeMesh(`subway_rail_low_${tag}`, sideRailGeo, matIron);
        lowRail.position.set(sgn * L.pierX, railBaseY + 0.09 * S, L.bayCenterZ - 0.04 * S);
        animGroup.add(topRail, lowRail);

        const balCount = 7;
        for (let b = 0; b < balCount; b++) {
            const bz = (L.stairRearZ + 0.26 * S) + (b / (balCount - 1)) * (sideRailLen - 0.28 * S);
            const bal = makeMesh(`subway_baluster_${tag}_${b + 1}`, balusterGeo, matIron);
            bal.position.set(sgn * L.pierX, railBaseY + balH * 0.5, bz);
            animGroup.add(bal);
        }
    }
    sideRailGeo.dispose();
    balusterGeo.dispose();

    // 5. Twin Front Entry Columns, Overhead Signboard Header & Globe Lamps
    const pierZ = L.stairFrontZ - 0.14 * S;
    const hasCanopy = canopyStyle !== 'open_rail';
    const frontColH = hasCanopy ? (L.colTopY - L.plinthH) : (L.headerY - L.plinthH + 0.24 * S);
    const colBaseGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.03 * S, 2, smooth);
    const colCapGeo = makeRoundedBox(0.28 * S, 0.12 * S, 0.28 * S, 0.025 * S, 2, smooth);
    const globeGeo = makeLatheProfile([
        [0, -L.rGlobe],
        [L.rGlobe * 0.55, -L.rGlobe * 0.84],
        [L.rGlobe * 0.96, -L.rGlobe * 0.32],
        [L.rGlobe, 0],
        [L.rGlobe * 0.94, L.rGlobe * 0.42],
        [L.rGlobe * 0.52, L.rGlobe * 0.86],
        [0, L.rGlobe]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.105 * S, 0.05 * S], [0.075 * S, 0.10 * S], [0, 0.10 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;
        const pBase = makeMesh(`subway_pier_base_${tag}`, colBaseGeo, matStone);
        pBase.position.set(px, L.plinthH + 0.09 * S, pierZ);
        const pShaft = markNamedPart(makeMesh(`subway_entry_column_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, frontColH + 0.04 * S, 0.20 * S, 0.032 * S, 2, smooth)), matIron));
        pShaft.position.set(px, L.plinthH + frontColH * 0.5, pierZ);
        const pCap = makeMesh(`subway_pier_cap_${tag}`, colCapGeo, matSteel);
        pCap.position.set(px, L.plinthH + frontColH - 0.02 * S, pierZ);
        animGroup.add(pBase, pShaft, pCap);

        const lampZ = pierZ + 0.24 * S;
        const lampY = L.headerY - 0.10 * S;
        makeStrutBetween(`subway_lamp_arm_${tag}`, [px, lampY - 0.12 * S, pierZ + 0.04 * S], [px, lampY - 0.04 * S, lampZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const collar = makeMesh(`subway_lamp_collar_${tag}`, collarGeo, matSteel);
        collar.position.set(px, lampY - 0.06 * S, lampZ);
        const globe = markNamedPart(makeMesh(`subway_lamp_globe_${tag}`, globeGeo, matGlow, false));
        globe.position.set(px, lampY + L.rGlobe + 0.01 * S, lampZ);
        animGroup.add(collar, globe);
    }
    colBaseGeo.dispose();
    colCapGeo.dispose();
    globeGeo.dispose();
    collarGeo.dispose();

    const headerW = L.pierX * 2 + 0.26 * S;
    const headerBox = markNamedPart(makeMesh('subway_header_signbox', bakeConvexEdgeHighlight(makeRoundedBox(headerW, 0.46 * S, 0.26 * S, 0.03 * S, 2, smooth)), matIron));
    headerBox.position.set(0, L.headerY, pierZ);
    animGroup.add(headerBox);

    const headerTrim = makeMesh('subway_header_trim', makeRoundedBox(headerW + 0.08 * S, 0.065 * S, 0.30 * S, 0.016 * S, 1, smooth), matSteel);
    headerTrim.position.set(0, L.headerY + 0.24 * S, pierZ);
    animGroup.add(headerTrim);

    mountSurfaceDecal('subway_header_sign_front', headerBox, signDecalMat, [Math.min(headerW - 0.24 * S, 2.70 * S), 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 6. Canopy Roof Structure (canopyStyle: arched_glass | flat_modern | open_rail)
    const canopyGroup = makeGroup('subway_canopy_group');
    let roofMountY = L.headerY + 0.28 * S;

    if (hasCanopy) {
        const rearColZ = L.stairRearZ - L.parapetThick * 0.5;
        const midColZ = (pierZ + rearColZ) * 0.5;
        const rearColH = L.colTopY - (wallBaseY + rearWallH);
        const midColH = L.colTopY - (wallBaseY + L.parapetH);
        const colMatGeoMid = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, midColH + 0.06 * S, 0.16 * S, 0.025 * S, 2, smooth));
        const colMatGeoRear = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, rearColH + 0.06 * S, 0.18 * S, 0.025 * S, 2, smooth));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            if (canopyStyle === 'arched_glass') {
                const mc = makeMesh(`subway_mid_col_${tag}`, colMatGeoMid, matIron);
                mc.position.set(sgn * L.pierX, wallBaseY + L.parapetH + midColH * 0.5 - 0.02 * S, midColZ);
                canopyGroup.add(mc);
            }
            const rc = makeMesh(`subway_rear_col_${tag}`, colMatGeoRear, matIron);
            rc.position.set(sgn * L.pierX, wallBaseY + rearWallH + rearColH * 0.5 - 0.02 * S, rearColZ);
            canopyGroup.add(rc);

            const beamLen = (pierZ - rearColZ) + 0.34 * S;
            const eaveBeam = makeMesh(`subway_eave_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.16 * S, beamLen, 0.022 * S, 2, smooth)), matIron);
            eaveBeam.position.set(sgn * L.pierX, L.colTopY, (pierZ + rearColZ) * 0.5);
            canopyGroup.add(eaveBeam);
        }
        colMatGeoMid.dispose();
        colMatGeoRear.dispose();

        if (canopyStyle === 'arched_glass') {
            const archHalfW = L.pierX + 0.04 * S;
            const ribZs = [pierZ - 0.02 * S, midColZ, rearColZ + 0.02 * S];
            const makeArchPts = (zPos) => {
                const pts = [];
                for (let k = 0; k <= 10; k++) {
                    const ang = Math.PI * (k / 10);
                    pts.push([Math.cos(ang) * archHalfW, L.colTopY + Math.sin(ang) * L.archRise, zPos]);
                }
                return pts;
            };
            ribZs.forEach((rz, idx) => {
                const ribGeo = makeTaperedTube(makeArchPts(rz), L.rRib, 14, 8, { profile: 'rect', squareness: 0.72 });
                const rib = markNamedPart(makeMesh(`subway_arch_rib_${idx + 1}`, ribGeo, matIron));
                canopyGroup.add(rib);
            });

            const vaultSpan = (pierZ - rearColZ) + 0.28 * S;
            const vaultZ0 = rearColZ - 0.14 * S;
            const vaultZ1 = pierZ + 0.14 * S;
            const vaultPts = [[0, 0, vaultZ0], [0, 0, (vaultZ0 + vaultZ1) * 0.5], [0, 0, vaultZ1]];
            const archProfile = [];
            const glassThick = 0.045 * S;
            for (let k = 0; k <= 12; k++) {
                const ang = Math.PI * (k / 12);
                archProfile.push([Math.cos(ang) * (archHalfW + 0.02 * S), L.colTopY + Math.sin(ang) * (L.archRise + 0.03 * S)]);
            }
            for (let k = 12; k >= 0; k--) {
                const ang = Math.PI * (k / 12);
                archProfile.push([Math.cos(ang) * (archHalfW - glassThick), L.colTopY + Math.sin(ang) * (L.archRise - glassThick)]);
            }
            const vaultGeo = makeLoftSurface(vaultPts, [
                { t: 0, profile: archProfile, scale: 1 },
                { t: 1, profile: archProfile, scale: 1 }
            ], { tubularSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
            const vaultGlass = markNamedPart(makeMesh('subway_vault_glass', vaultGeo, matGlass, false));
            canopyGroup.add(vaultGlass);

            for (const angDeg of [35, 90, 145]) {
                const rad = (angDeg * Math.PI) / 180;
                const purlin = makeMesh(`subway_purlin_${angDeg}`, makeRoundedBox(0.065 * S, 0.065 * S, vaultSpan + 0.04 * S, 0.012 * S, 1, 2.5), matSteel);
                purlin.position.set(Math.cos(rad) * archHalfW, L.colTopY + Math.sin(rad) * L.archRise + 0.04 * S, (vaultZ0 + vaultZ1) * 0.5);
                canopyGroup.add(purlin);
            }
            roofMountY = L.colTopY + L.archRise + 0.10 * S;
        } else {
            const roofW = L.pierX * 2 + 0.68 * S;
            const roofD = (pierZ - rearColZ) + 0.72 * S;
            const roofZ = (pierZ + rearColZ) * 0.5 + 0.08 * S;
            const flatSlab = markNamedPart(makeMesh('subway_flat_canopy', bakeConvexEdgeHighlight(makeRoundedBox(roofW, 0.22 * S, roofD, 0.04 * S, 2, smooth)), matIron));
            flatSlab.position.set(0, L.colTopY + 0.11 * S, roofZ);
            canopyGroup.add(flatSlab);

            const roofTrim = makeMesh('subway_flat_trim', makeRoundedBox(roofW + 0.08 * S, 0.06 * S, roofD + 0.08 * S, 0.015 * S, 1, smooth), matTrim);
            roofTrim.position.set(0, L.colTopY + 0.14 * S, roofZ);
            canopyGroup.add(roofTrim);

            const skylightFrame = makeMesh('subway_skylight_frame', makeRecessedPanel(roofW * 0.66, 0.10 * S, roofD * 0.58, 0.10 * S, 0.05 * S, 0.014 * S, { upAxis: '+y' }), matSteel);
            skylightFrame.position.set(0, L.colTopY + 0.24 * S, roofZ - 0.06 * S);
            const skylightGlass = makeMesh('subway_skylight_glass', makeRoundedBox(roofW * 0.54, 0.04 * S, roofD * 0.46, 0.01 * S, 1, 2.5), matGlass, false);
            skylightGlass.position.set(0, L.colTopY + 0.26 * S, roofZ - 0.06 * S);
            canopyGroup.add(skylightFrame, skylightGlass);

            const ceilingGlow = makeMesh('subway_canopy_underlight', makeRoundedBox(L.bayW * 0.72, 0.04 * S, roofD * 0.62, 0.01 * S, 1, 2.5), matGlow, false);
            ceilingGlow.position.set(0, L.colTopY - 0.01 * S, roofZ);
            canopyGroup.add(ceilingGlow);
            roofMountY = L.colTopY + 0.28 * S;
        }
        animGroup.add(canopyGroup);
    }

    // 7. Hero Asymmetric Urban Accents (Clamped Strictly Inside Plinth Bounds)
    const sideVent = markNamedPart(makeMesh('subway_side_vent_grate', makeRecessedPanel(0.62 * S, 0.06 * S, 0.96 * S, 0.06 * S, 0.04 * S, 0.01 * S, { upAxis: '+y' }), matSteel));
    sideVent.position.set(-(L.bayW * 0.5 + sideDeckW * 0.54), L.plinthH - 0.01 * S, L.bayCenterZ - 0.65 * S);
    animGroup.add(sideVent);

    if (hasTransitTotem) {
        const totemX = L.bayW * 0.5 + sideDeckW * 0.58;
        const totemZ = L.stairFrontZ + 0.26 * S;
        const totemBase = makeMesh('subway_totem_base', makeRoundedBox(0.56 * S, 0.24 * S, 0.48 * S, 0.04 * S, 2, smooth), matStone);
        totemBase.position.set(totemX, L.plinthH + 0.10 * S, totemZ);
        const totemPole = markNamedPart(makeMesh('subway_totem_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 2.86 * S, 0.16 * S, 0.03 * S, 2, smooth)), matIron));
        totemPole.position.set(totemX, L.plinthH + 1.56 * S, totemZ);
        const totemStripe = makeMesh('subway_totem_glow_strip', makeRoundedBox(0.06 * S, 1.95 * S, 0.19 * S, 0.012 * S, 1, 2.5), matGlow, false);
        totemStripe.position.set(totemX, L.plinthH + 1.38 * S, totemZ);
        const totemDrum = markNamedPart(makeMesh('subway_totem_drum', makeLatheProfile([
            [0, -0.09 * S], [0.32 * S, -0.09 * S], [0.35 * S, -0.05 * S], [0.35 * S, 0.05 * S], [0.32 * S, 0.09 * S], [0, 0.09 * S]
        ], 16), matSteel));
        totemDrum.rotation.x = Math.PI * 0.5;
        totemDrum.position.set(totemX, L.plinthH + 3.06 * S, totemZ);
        animGroup.add(totemBase, totemPole, totemStripe, totemDrum);

        mountSurfaceDecal('subway_totem_badge_front', totemDrum, totemBadgeMat, [0.56 * S, 0.56 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
        mountSurfaceDecal('subway_totem_badge_back', totemDrum, totemBadgeMat, [0.56 * S, 0.56 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const kioskX = -(L.bayW * 0.5 + sideDeckW * 0.56);
        const kioskZ = L.bayCenterZ + 0.58 * S;
        const kioskPedestal = makeMesh('subway_map_pedestal', makeRoundedBox(0.32 * S, 0.42 * S, 0.88 * S, 0.03 * S, 2, smooth), matStone);
        kioskPedestal.position.set(kioskX, L.plinthH + 0.19 * S, kioskZ);
        const kioskBoard = markNamedPart(makeMesh('subway_map_kiosk', makeRecessedPanel(0.22 * S, 1.12 * S, 0.96 * S, 0.08 * S, 0.05 * S, 0.016 * S, { face: '-x' }), matIron));
        kioskBoard.position.set(kioskX, L.plinthH + 0.94 * S, kioskZ);
        animGroup.add(kioskPedestal, kioskBoard);

        mountSurfaceDecal('subway_map_face', kioskBoard, mapDecalMat, [0.76 * S, 0.92 * S], {
            face: '-x', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
        });

        const planterX = L.bayW * 0.5 + sideDeckW * 0.56;
        const planterZ = L.bayCenterZ - 0.85 * S;
        const planterBox = markNamedPart(makeMesh('subway_planter_box', makeRoundedBox(0.68 * S, 0.46 * S, 1.08 * S, 0.04 * S, 2, smooth), matConcrete));
        planterBox.position.set(planterX, L.plinthH + 0.21 * S, planterZ);
        const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.05, scaleY: 0.84, scaleZ: 1.15 });
        const shrubA = makeMesh('subway_planter_shrub_a', shrubGeo, matFoliage);
        shrubA.position.set(planterX, L.plinthH + 0.52 * S, planterZ - 0.22 * S);
        const shrubB = makeMesh('subway_planter_shrub_b', shrubGeo, matFoliage);
        shrubB.position.set(planterX, L.plinthH + 0.48 * S, planterZ + 0.24 * S);
        shrubB.scale.setScalar(0.86);
        animGroup.add(planterBox, shrubA, shrubB);
        shrubGeo.dispose();
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.stairFrontZ + 0.52 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, L.bayCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.headerY, pierZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([basePad, frontApron, rearDeck], { name: 'col_subway_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetMeshes, { name: 'col_subway_parapets', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasCanopy) {
        addAutoCollider(canopyGroup, { name: 'col_subway_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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