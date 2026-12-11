// Asset: big_ben | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental Victorian Gothic Clock Tower (Elizabeth Tower) · 16D_world_landmark
// Includes 4x 512px Roman-numeral clock dials, Ayrton Light belfry, & asymmetric Westminster wing

export const meta = {
    id: 'big_ben',
    name: 'Big Ben Elizabeth Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'clock_tower', 'big_ben', 'victorian', 'gothic', 'monument', 'city', 'architecture'],
    region: ['europe'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'westminster_limestone', options: ['westminster_limestone', 'twilight_slate', 'gilded_heritage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasParliamentWing: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Westminster Limestone',
            values: { colorway: 'westminster_limestone', accentColor: '', spireRatio: 1.0, hasParliamentWing: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Freestanding Clock Tower',
            values: { colorway: 'gilded_heritage', accentColor: '', spireRatio: 0.88, hasParliamentWing: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Sovereign Spire',
            values: { colorway: 'westminster_limestone', accentColor: '', spireRatio: 1.16, hasParliamentWing: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Thames Night Illumination',
            values: { colorway: 'twilight_slate', accentColor: '#FFBE42', spireRatio: 1.04, hasParliamentWing: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twilight Watchtower',
            values: { colorway: 'twilight_slate', accentColor: '#00E5FF', spireRatio: 1.08, hasParliamentWing: false, hasFloodlights: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['westminster_bridge', 'london_red_phone_box', 'double_decker_bus', 'victorian_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFlaredRoof,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['westminster_limestone', 'twilight_slate', 'gilded_heritage'], 'westminster_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.16, 1.0);
    const hasParliamentWing = options.hasParliamentWing !== undefined ? Boolean(options.hasParliamentWing) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasParliamentWing, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        westminster_limestone: {
            stone: '#D9C4A1', stoneDark: '#A89372', slate: '#3B4652',
            iron: '#2E343D', gold: '#D8A642', dialBg: '#FFF6E5', glow: '#FFAE38'
        },
        twilight_slate: {
            stone: '#8B94A0', stoneDark: '#5A6370', slate: '#262E3A',
            iron: '#1F242C', gold: '#C9A252', dialBg: '#F4F7FA', glow: '#00E5FF'
        },
        gilded_heritage: {
            stone: '#E5CFA8', stoneDark: '#B39669', slate: '#33424E',
            iron: '#34302C', gold: '#E2B44B', dialBg: '#FFF8EB', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.westminster_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthStepH = 0.50 * S;
    const plinthH = 1.30 * S;
    const baseH = 2.50 * S;
    const shaftH = 11.40 * S;
    const clockH = 4.50 * S;
    const parapetH = 1.10 * S;
    const roofH = 3.60 * S * spireRatio;
    const lanternH = 1.90 * S * spireRatio;
    const spireH = 2.10 * S * spireRatio;

    const plinthTopY = plinthStepH + plinthH - 0.04 * S;
    const baseTopY = plinthTopY + baseH - 0.04 * S;
    const shaftTopY = baseTopY + shaftH - 0.04 * S;
    const clockTopY = shaftTopY + clockH - 0.04 * S;
    const parapetTopY = clockTopY + parapetH - 0.04 * S;
    const roofTopY = parapetTopY + roofH - 0.06 * S;
    const lanternTopY = roofTopY + lanternH - 0.04 * S;
    const spireTopY = lanternTopY + spireH - 0.04 * S;

    const L = strictLayout({
        S,
        spireRatio,
        hasParliamentWing,
        hasFloodlights,
        plinthStepW: 9.40 * S,
        plinthStepH,
        plinthW: 8.40 * S,
        plinthH,
        plinthTopY,
        baseW: 6.20 * S,
        baseH,
        baseTopY,
        shaftW: 5.40 * S,
        shaftH,
        shaftTopY,
        clockW: 6.00 * S,
        clockH,
        clockTopY,
        parapetW: 6.32 * S,
        parapetH,
        parapetTopY,
        roofW: 5.10 * S,
        roofH,
        roofTopY,
        lanternW: 2.35 * S,
        lanternH,
        lanternTopY,
        spireW: 1.95 * S,
        spireH,
        spireTopY,
        rClock: 1.56 * S,
        wingW: 4.80 * S,
        wingH: 5.60 * S,
        wingD: 4.90 * S,
        wingRoofH: 2.25 * S
    });

    const matStone = makeMat('mat_bb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_bb_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matSlate = makeMat('mat_bb_slate', 'secondary_trim', {
        color: pal.slate, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_bb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGold = makeMat('mat_bb_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_bb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matWindowGlow = makeMat('mat_bb_window_glow', 'emissive_core', {
        color: '#2B3542', roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_bb_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;

        ctx2d.fillStyle = pal.dialBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.96, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.14, cy + Math.sin(ang) * r * 0.14);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.58, cy + Math.sin(ang) * r * 0.58);
            ctx2d.stroke();
        }

        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx2d.fillStyle = pal.iron;
        ctx2d.font = 'bold 40px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const nx = cx + Math.cos(ang) * r * 0.73;
            const ny = cy + Math.sin(ang) * r * 0.73;
            ctx2d.fillText(numerals[i], nx, ny, 64);
        }

        // Minute hand (at 10 min) & Hour hand (at 10 o'clock)
        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.44, cy - r * 0.25);
        ctx2d.stroke();

        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.06,
        dayEmissive: '#FFE8B0',
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bb_heritage_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 38px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ELIZABETH TOWER', w * 0.5, h * 0.38, w - 64);
        ctx2d.fillStyle = '#F2E4C8';
        ctx2d.font = 'bold 24px Georgia, serif';
        ctx2d.fillText('WESTMINSTER · ANNO 1859', w * 0.5, h * 0.70, w - 80);
    }, {
        width: 512,
        height: 192,
        roughness: 0.32,
        metalness: 0.42,
        dayEmissive: pal.gold,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.westminster_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bb_stone) matByName.mat_bb_stone.color.set(p.stone);
        if (matByName.mat_bb_stone_dark) matByName.mat_bb_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_bb_slate) matByName.mat_bb_slate.color.set(p.slate);
        if (matByName.mat_bb_iron) matByName.mat_bb_iron.color.set(p.iron);
        if (matByName.mat_bb_gold) matByName.mat_bb_gold.color.set(p.gold);
        if (matByName.mat_bb_beacon) {
            matByName.mat_bb_beacon.color.set(g);
            setDayEmissive(matByName.mat_bb_beacon, g, 0.30);
            setNightEmissive(matByName.mat_bb_beacon, g, 1.75);
        }
        if (matByName.mat_bb_window_glow) {
            setDayEmissive(matByName.mat_bb_window_glow, g, 0.06);
            setNightEmissive(matByName.mat_bb_window_glow, g, 1.15);
        }
        if (matByName.mat_bb_clock_dial) {
            setDayEmissive(matByName.mat_bb_clock_dial, '#FFE8B0', 0.16);
            setNightEmissive(matByName.mat_bb_clock_dial, g, 1.35);
        }
        if (matByName.mat_bb_heritage_plaque) {
            setDayEmissive(matByName.mat_bb_heritage_plaque, p.gold, 0.10);
            setNightEmissive(matByName.mat_bb_heritage_plaque, g, 0.85);
        }
    });

    // 1. Stepped Plinth & Base Chamber
    const plinthStep = markNamedPart(makeMesh('bb_plinth_step', makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepW, 0.10 * S, 1, 2.45), matStoneDark));
    plinthStep.position.set(0, L.plinthStepH * 0.5, 0);
    animGroup.add(plinthStep);

    const plinth = markNamedPart(makeMesh('bb_plinth_main', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.12 * S, 2, 2.45), matStoneDark));
    plinth.position.set(0, L.plinthStepH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const baseChamber = markNamedPart(makeMesh('bb_base_chamber', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.12 * S, 2, 2.45)), matStone));
    baseChamber.position.set(0, L.plinthTopY + L.baseH * 0.5, 0);
    animGroup.add(baseChamber);

    const baseCornice = makeMesh('bb_base_cornice', makeRoundedBox(L.baseW + 0.34 * S, 0.32 * S, L.baseW + 0.34 * S, 0.06 * S, 1, 2.4), matStoneDark);
    baseCornice.position.set(0, L.baseTopY - 0.12 * S, 0);
    animGroup.add(baseCornice);

    // Recessed Gothic Entry Vestibule (+Z)
    const entryPortal = markNamedPart(makeMesh('bb_entry_portal', makeRecessedPanel(2.15 * S, 2.05 * S, 0.72 * S, 0.28 * S, 0.44 * S, 0.05 * S), matIron));
    entryPortal.position.set(0, L.plinthTopY + 1.02 * S, L.baseW * 0.5 + 0.06 * S);
    animGroup.add(entryPortal);

    const entryHood = makeMesh('bb_entry_hood', makeRoundedBox(2.45 * S, 0.26 * S, 0.82 * S, 0.05 * S, 1, 2.4), matGold);
    entryHood.position.set(0, L.plinthTopY + 2.12 * S, L.baseW * 0.5 + 0.10 * S);
    animGroup.add(entryHood);

    // 2. Main Limestone Shaft, Corner Turret Buttresses & Gothic Lancets
    const mainShaft = markNamedPart(makeMesh('bb_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.12 * S, 2, 2.45)), matStone));
    mainShaft.position.set(0, L.baseTopY + L.shaftH * 0.5, 0);
    animGroup.add(mainShaft);

    mountSurfaceDecal('bb_heritage_plaque', mainShaft, matPlaque, [2.45 * S, 0.88 * S], {
        face: '+z', offsetUV: [0, -L.shaftH * 0.41], surfaceOffset: 0.020 * S, parent: animGroup
    });

    const buttressGeo = makeRoundedBox(0.76 * S, L.shaftH + L.baseH - 0.12 * S, 0.76 * S, 0.08 * S, 1, 2.4);
    const buttressCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.46 * S, 0.85 * S, 4)));
    buttressCapGeo.rotateY(Math.PI * 0.25);
    const bollardGeo = makeRoundedBox(0.44 * S, 0.92 * S, 0.44 * S, 0.06 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const but = makeMesh(`bb_corner_buttress_${tag}`, buttressGeo, matStoneDark);
            but.position.set(sx * (L.shaftW * 0.5 - 0.14 * S), L.plinthTopY + (L.baseH + L.shaftH) * 0.5 - 0.08 * S, sz * (L.shaftW * 0.5 - 0.14 * S));
            animGroup.add(but);

            const bCap = makeMesh(`bb_buttress_cap_${tag}`, buttressCapGeo, matGold);
            bCap.position.set(but.position.x, L.shaftTopY + 0.28 * S, but.position.z);
            animGroup.add(bCap);

            const bol = makeMesh(`bb_plinth_bollard_${tag}`, bollardGeo, matIron);
            placeOnPlinth(bol, plinth, { xRatio: sx * 0.88, zRatio: sz * 0.88, margin: 0.20 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();
    bollardGeo.dispose();

    // Horizontal Gothic Stringcourses
    const bandGeo = makeRoundedBox(L.shaftW + 0.30 * S, 0.28 * S, L.shaftW + 0.30 * S, 0.06 * S, 1, 2.4);
    for (let bi = 1; bi <= 3; bi++) {
        const band = makeMesh(`bb_shaft_band_${bi}`, bandGeo, matStoneDark);
        band.position.set(0, L.baseTopY + L.shaftH * (bi / 4), 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // 4-Face Vertical Gothic Mullions & Narrow Lancet Windows
    const mullionGeo = makeRoundedBox(0.20 * S, L.shaftH * 0.86, 0.16 * S, 0.04 * S, 1, 2.35);
    const lancetGeo = makeRoundedBox(0.32 * S, 1.35 * S, 0.12 * S, 0.03 * S, 1, 2.35);
    const faces = [
        { tag: 'f', rotY: 0, dx: 0, dz: 1 },
        { tag: 'b', rotY: Math.PI, dx: 0, dz: -1 },
        { tag: 'l', rotY: Math.PI * 0.5, dx: 1, dz: 0 },
        { tag: 'r', rotY: -Math.PI * 0.5, dx: -1, dz: 0 }
    ];
    for (const f of faces) {
        for (const ox of [-1.15 * S, 0, 1.15 * S]) {
            const mul = makeMesh(`bb_mullion_${f.tag}_${ox === 0 ? 'c' : (ox > 0 ? 'p' : 'n')}`, mullionGeo, matStoneDark);
            const dist = L.shaftW * 0.5 + 0.04 * S;
            mul.position.set(f.dx * dist + (f.dz !== 0 ? ox : 0), L.baseTopY + L.shaftH * 0.52, f.dz * dist + (f.dx !== 0 ? ox : 0));
            mul.rotation.y = f.rotY;
            animGroup.add(mul);
        }
        for (let row = 0; row < 2; row++) {
            const wy = L.baseTopY + L.shaftH * (0.37 + row * 0.25);
            for (const wx of [-0.58 * S, 0.58 * S]) {
                const win = makeMesh(`bb_lancet_${f.tag}_${row + 1}_${wx > 0 ? 'p' : 'n'}`, lancetGeo, matWindowGlow, false);
                const wDist = L.shaftW * 0.5 + 0.03 * S;
                win.position.set(f.dx * wDist + (f.dz !== 0 ? wx : 0), wy, f.dz * wDist + (f.dx !== 0 ? wx : 0));
                win.rotation.y = f.rotY;
                animGroup.add(win);
            }
        }
    }
    mullionGeo.dispose();
    lancetGeo.dispose();

    // 3. Corbeled Clock Stage & 4 Illuminated 512px Gothic Clock Dials
    const clockCorbel = makeMesh('bb_clock_corbel', makeRoundedBox(L.clockW + 0.16 * S, 0.52 * S, L.clockW + 0.16 * S, 0.08 * S, 1, 2.4, 1.12), matStoneDark);
    clockCorbel.position.set(0, L.shaftTopY + 0.18 * S, 0);
    animGroup.add(clockCorbel);

    const clockStage = markNamedPart(makeMesh('bb_clock_stage', bakeConvexEdgeHighlight(makeRoundedBox(L.clockW, L.clockH, L.clockW, 0.14 * S, 2, 2.45)), matStone));
    clockStage.position.set(0, L.shaftTopY + L.clockH * 0.5, 0);
    animGroup.add(clockStage);

    const clockCenterY = L.shaftTopY + L.clockH * 0.54;
    const dialHostGeo = new THREE.CylinderGeometry(L.rClock, L.rClock, 0.16 * S, 24);
    const bezelGeo = new THREE.TorusGeometry(L.rClock + 0.05 * S, 0.11 * S, 8, 24);
    const friezeGeo = makeRoundedBox(3.45 * S, 0.34 * S, 0.20 * S, 0.04 * S, 1, 2.4);

    for (const f of faces) {
        const dialHost = markNamedPart(makeMesh(`bb_clock_housing_${f.tag}`, dialHostGeo, matIron));
        const hDist = L.clockW * 0.5 + 0.05 * S;
        dialHost.position.set(f.dx * hDist, clockCenterY, f.dz * hDist);
        if (f.dz !== 0) {
            dialHost.rotation.x = Math.PI * 0.5;
        } else {
            dialHost.rotation.z = Math.PI * 0.5;
        }
        animGroup.add(dialHost);

        const faceName = f.dz > 0 ? '+z' : (f.dz < 0 ? '-z' : (f.dx > 0 ? '+x' : '-x'));
        const dialDiam = L.rClock * 1.82;
        mountSurfaceDecal(`bb_clock_face_${f.tag}`, dialHost, matClockDial, [dialDiam, dialDiam], {
            face: faceName, shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup
        });

        const bezel = makeMesh(`bb_clock_bezel_${f.tag}`, bezelGeo, matGold);
        const bDist = L.clockW * 0.5 + 0.10 * S;
        bezel.position.set(f.dx * bDist, clockCenterY, f.dz * bDist);
        bezel.rotation.y = f.rotY;
        animGroup.add(bezel);

        const frieze = makeMesh(`bb_clock_frieze_${f.tag}`, friezeGeo, matGold);
        frieze.position.set(f.dx * (L.clockW * 0.5 + 0.06 * S), L.shaftTopY + 0.58 * S, f.dz * (L.clockW * 0.5 + 0.06 * S));
        frieze.rotation.y = f.rotY;
        animGroup.add(frieze);
    }
    dialHostGeo.dispose();
    bezelGeo.dispose();
    friezeGeo.dispose();

    // 4. Belfry Parapet, Corner Spirelets, Steep Pyramidal Slate Roof & Dormers
    const parapet = markNamedPart(makeMesh('bb_belfry_parapet', makeRoundedBox(L.parapetW, L.parapetH, L.parapetW, 0.10 * S, 2, 2.4), matStoneDark));
    parapet.position.set(0, L.clockTopY + L.parapetH * 0.5, 0);
    animGroup.add(parapet);

    const crestRail = makeMesh('bb_parapet_crest', makeRoundedBox(L.parapetW + 0.16 * S, 0.24 * S, L.parapetW + 0.16 * S, 0.05 * S, 1, 2.4), matGold);
    crestRail.position.set(0, L.parapetTopY - 0.04 * S, 0);
    animGroup.add(crestRail);

    const roofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.roofW * 0.72, L.roofH, 4)));
    roofGeo.rotateY(Math.PI * 0.25);
    const mainRoof = markNamedPart(makeMesh('bb_pyramidal_roof', roofGeo, matSlate));
    mainRoof.position.set(0, L.parapetTopY + L.roofH * 0.5 - 0.06 * S, 0);
    animGroup.add(mainRoof);
    roofGeo.dispose();

    const spireletBaseGeo = makeRoundedBox(0.56 * S, 0.85 * S, 0.56 * S, 0.06 * S, 1, 2.4);
    const spireletConeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.36 * S, 1.55 * S * spireRatio, 4)));
    spireletConeGeo.rotateY(Math.PI * 0.25);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.parapetW * 0.44);
            const pz = sz * (L.parapetW * 0.44);
            const spBase = makeMesh(`bb_spirelet_base_${tag}`, spireletBaseGeo, matStone);
            spBase.position.set(px, L.parapetTopY + 0.36 * S, pz);
            animGroup.add(spBase);

            const spCone = makeMesh(`bb_spirelet_cone_${tag}`, spireletConeGeo, matGold);
            spCone.position.set(px, L.parapetTopY + 0.74 * S + 0.775 * S * spireRatio, pz);
            animGroup.add(spCone);
        }
    }
    spireletBaseGeo.dispose();
    spireletConeGeo.dispose();

    const dormerGeo = makeRoundedBox(0.74 * S, 0.92 * S, 0.72 * S, 0.06 * S, 1, 2.4);
    for (const f of faces) {
        const dorm = makeMesh(`bb_roof_dormer_${f.tag}`, dormerGeo, matGold);
        const dDist = L.roofW * 0.31;
        dorm.position.set(f.dx * dDist, L.parapetTopY + L.roofH * 0.34, f.dz * dDist);
        dorm.rotation.y = f.rotY;
        animGroup.add(dorm);
    }
    dormerGeo.dispose();

    // 5. Ayrton Light Belfry Lantern & Gilded Pinnacle Spire
    const lanternFloor = makeMesh('bb_lantern_floor', makeRoundedBox(L.lanternW, 0.28 * S, L.lanternW, 0.05 * S, 1, 2.4), matGold);
    lanternFloor.position.set(0, L.roofTopY + 0.08 * S, 0);
    animGroup.add(lanternFloor);

    const lanternCap = makeMesh('bb_lantern_cap', makeRoundedBox(L.lanternW + 0.14 * S, 0.28 * S, L.lanternW + 0.14 * S, 0.05 * S, 1, 2.4), matGold);
    lanternCap.position.set(0, L.lanternTopY - 0.06 * S, 0);
    animGroup.add(lanternCap);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.lanternW * 0.38);
            const cz = sz * (L.lanternW * 0.38);
            makeStrutBetween(
                `bb_lantern_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [cx, L.roofTopY + 0.12 * S, cz],
                [cx, L.lanternTopY - 0.08 * S, cz],
                0.11 * S, matIron, { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const ayrtonCore = markNamedPart(makeMesh('bb_ayrton_beacon', new THREE.CylinderGeometry(0.46 * S, 0.52 * S, L.lanternH * 0.72, 12), matBeacon, false));
    ayrtonCore.position.set(0, L.roofTopY + L.lanternH * 0.5, 0);
    animGroup.add(ayrtonCore);

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.spireW * 0.68, L.spireH, 4)));
    spireGeo.rotateY(Math.PI * 0.25);
    const topSpire = markNamedPart(makeMesh('bb_top_spire', spireGeo, matGold));
    topSpire.position.set(0, L.lanternTopY + L.spireH * 0.5 - 0.04 * S, 0);
    animGroup.add(topSpire);
    spireGeo.dispose();

    const finialOrb = makeMesh('bb_finial_orb', new THREE.SphereGeometry(0.24 * S, 10, 8), matGold);
    finialOrb.position.set(0, L.spireTopY + 0.12 * S, 0);
    animGroup.add(finialOrb);

    const finialRod = makeMesh('bb_finial_rod', new THREE.CylinderGeometry(0.05 * S, 0.07 * S, 0.82 * S, 8), matGold);
    finialRod.position.set(0, L.spireTopY + 0.52 * S, 0);
    animGroup.add(finialRod);

    // 6. Asymmetric Westminster Palace Lower Wing (-X Hero Asymmetry)
    let wingGroup = null;
    if (hasParliamentWing) {
        wingGroup = makeMesh('bb_parliament_wing', bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.12 * S, 2, 2.45)), matStone);
        const wingX = -L.baseW * 0.5 - L.wingW * 0.5 + 0.28 * S;
        wingGroup.position.set(wingX, L.plinthStepH + L.wingH * 0.5 - 0.02 * S, 0);
        animGroup.add(markNamedPart(wingGroup));

        const wingRoof = markNamedPart(makeMesh('bb_wing_roof', makeFlaredRoof(L.wingW + 0.36 * S, L.wingRoofH, L.wingD + 0.36 * S, 0.16 * S, 0.06 * S, { ridgeAxis: 'x' }), matSlate));
        wingRoof.position.set(wingX, L.plinthStepH + L.wingH - 0.06 * S, 0);
        animGroup.add(wingRoof);

        const wingRidge = makeMesh('bb_wing_ridge_crest', makeRoundedBox(L.wingW + 0.20 * S, 0.24 * S, 0.22 * S, 0.04 * S, 1, 2.3), matGold);
        wingRidge.position.set(wingX, L.plinthStepH + L.wingH + L.wingRoofH - 0.06 * S, 0);
        animGroup.add(wingRidge);

        const wingWinGeo = makeRoundedBox(0.68 * S, 1.45 * S, 0.14 * S, 0.04 * S, 1, 2.35);
        for (const sz of [-1, 1]) {
            for (const ox of [-1.25 * S, 0.15 * S]) {
                const ww = makeMesh(`bb_wing_win_${sz > 0 ? 'f' : 'b'}_${ox > 0 ? 'i' : 'o'}`, wingWinGeo, matWindowGlow, false);
                ww.position.set(wingX + ox, L.plinthStepH + L.wingH * 0.56, sz * (L.wingD * 0.5 + 0.03 * S));
                animGroup.add(ww);
            }
        }
        wingWinGeo.dispose();

        const turretX = wingX - L.wingW * 0.44;
        const wingTurret = makeMesh('bb_wing_chimney_turret', makeRoundedBox(0.88 * S, L.wingH + 1.85 * S, 0.88 * S, 0.08 * S, 1, 2.4), matStoneDark);
        wingTurret.position.set(turretX, L.plinthStepH + (L.wingH + 1.85 * S) * 0.5 - 0.02 * S, L.wingD * 0.36);
        animGroup.add(wingTurret);

        const turretCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.56 * S, 1.10 * S, 4)));
        turretCapGeo.rotateY(Math.PI * 0.25);
        const turretCap = makeMesh('bb_wing_turret_cap', turretCapGeo, matGold);
        turretCap.position.set(turretX, L.plinthStepH + L.wingH + 1.85 * S + 0.48 * S, L.wingD * 0.36);
        animGroup.add(turretCap);
        turretCapGeo.dispose();
    }

    // 7. Optional Architectural Floodlights
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.46 * S, 0.72 * S, 0.46 * S, 0.06 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.78, 0.78], [0.78, 0.78], [-0.78, -0.78], [0.78, -0.78]]) {
            const post = makeMesh(`bb_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matIron);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`bb_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.42 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 8. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.baseW * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.spireTopY + 0.95 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthStep, plinth], { name: 'col_bb_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([baseChamber, mainShaft, clockStage, parapet, mainRoof, topSpire], { name: 'col_bb_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (wingGroup) {
        addAutoCollider(wingGroup, { name: 'col_bb_wing', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}