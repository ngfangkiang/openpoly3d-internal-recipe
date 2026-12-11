// Asset: herringbone_wood_floor | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular herringbone parquet floor tile (y = 0 top-center, flat mating edges).
export const meta = {
    id: 'herringbone_wood_floor',
    name: 'Herringbone Wood Floor',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['floor', 'herringbone', 'parquet', 'wood', 'modular', 'interior', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_oak', options: ['honey_oak', 'smoked_walnut', 'nordic_ash', 'chevron_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plankWidth: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.18, step: 0.01 },
        slabThickness: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.24, step: 0.04 },
        borderStyle: { type: 'select', group: 'structure', default: 'brass_inlay', options: ['brass_inlay', 'mitered_frame', 'none'] },
        hasFloorVent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Honey Oak Brass Inlay',
            values: { colorway: 'honey_oak', accentColor: '', plankWidth: 0.14, slabThickness: 0.16, borderStyle: 'brass_inlay', hasFloorVent: true, nightMode: false }
        },
        compact_min: {
            label: 'Seamless Nordic Ash',
            values: { colorway: 'nordic_ash', accentColor: '', plankWidth: 0.18, slabThickness: 0.12, borderStyle: 'none', hasFloorVent: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Mahogany Parquet',
            values: { colorway: 'chevron_mahogany', accentColor: '#E5B85C', plankWidth: 0.11, slabThickness: 0.24, borderStyle: 'brass_inlay', hasFloorVent: true, nightMode: false }
        },
        night_or_state: {
            label: 'Walnut Evening Glow',
            values: { colorway: 'smoked_walnut', accentColor: '#FF9E2C', plankWidth: 0.14, slabThickness: 0.18, borderStyle: 'brass_inlay', hasFloorVent: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Classic Framed Walnut',
            values: { colorway: 'smoked_walnut', accentColor: '', plankWidth: 0.16, slabThickness: 0.20, borderStyle: 'mitered_frame', hasFloorVent: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_wainscot_wall', 'oak_baseboard_corner', 'brass_floor_register', 'coffered_timber_ceiling'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_oak', 'smoked_walnut', 'nordic_ash', 'chevron_mahogany'], 'honey_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plankWidth = clamp(options.plankWidth, 0.11, 0.18, 0.14);
    const slabThickness = clamp(options.slabThickness, 0.12, 0.24, 0.16);
    const borderStyle = pick(options.borderStyle, ['brass_inlay', 'mitered_frame', 'none'], 'brass_inlay');
    const hasFloorVent = options.hasFloorVent !== undefined ? Boolean(options.hasFloorVent) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, plankWidth, slabThickness, borderStyle, hasFloorVent, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        honey_oak: { primary: '#A87645', mid: '#946336', dark: '#7B4F28', border: '#87572E', subfloor: '#4B4845', joist: '#6A472A', brass: '#D4A24C', led: '#FF9E2C' },
        smoked_walnut: { primary: '#5E4230', mid: '#4E3526', dark: '#3E291D', border: '#462F21', subfloor: '#383635', joist: '#4A3425', brass: '#CFA052', led: '#FF9E2C' },
        nordic_ash: { primary: '#CBB696', mid: '#BCA482', dark: '#A68D6C', border: '#B29977', subfloor: '#5B5956', joist: '#88745B', brass: '#C4B38E', led: '#FFE0A3' },
        chevron_mahogany: { primary: '#7C3E2A', mid: '#693221', dark: '#542618', border: '#612C1C', subfloor: '#3E3634', joist: '#522E21', brass: '#DFAA4F', led: '#FFB14A' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_oak;
    const brassHex = resolveHex(accentColor, pal.brass);
    const ledHex = resolveHex(accentColor, pal.led);

    const hasBorder = borderStyle !== 'none';
    const hasBrass = borderStyle === 'brass_inlay';
    const borderW = hasBorder ? 0.135 : 0.0;
    const brassStripW = hasBrass ? 0.016 : 0.0;
    const innerHalf = hasBorder ? (1.0 - borderW - brassStripW - 0.004) : 0.998;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        plankH: 0.022,
        groutH: 0.012,
        subfloorH: Math.max(0.036, slabThickness * 0.34),
        joistH: Math.max(0.05, slabThickness - 0.022 - Math.max(0.036, slabThickness * 0.34)),
        joistW: 0.09,
        plankU: plankWidth,
        plankGap: 0.003,
        borderW,
        brassStripW,
        innerHalf,
        ventW: 0.34,
        ventD: 0.18,
        ventX: 0.56,
        ventZ: 0.56,
        hasBorder: hasBorder ? 1 : 0,
        hasBrass: hasBrass ? 1 : 0,
        hasFloorVent: hasFloorVent ? 1 : 0
    });

    const roughWood = clamp(roleProfile.roughnessLadder?.fabricOrWood, 0.64, 0.78, 0.70);
    const roughMetal = clamp(roleProfile.roughnessLadder?.metal, 0.24, 0.32, 0.26);

    const matWoodPrimary = makeMat('mat_floor_wood_primary', 'wood_natural', {
        color: pal.primary, roughness: roughWood, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoAxis: 'uniform', weathering: 'subtle'
    });
    const matWoodMid = makeMat('mat_floor_wood_mid', 'wood_natural', {
        color: pal.mid, roughness: roughWood + 0.04, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoAxis: 'uniform', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_floor_wood_dark', 'wood_natural', {
        color: pal.dark, roughness: roughWood + 0.07, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoAxis: 'uniform', weathering: 'subtle'
    });
    const matWoodBorder = makeMat('mat_floor_wood_border', 'wood_natural', {
        color: pal.border, roughness: Math.max(0.62, roughWood - 0.03), metalness: 0.03,
        microTexture: true, microKind: 'wood', aoAxis: 'uniform', weathering: 'subtle'
    });
    const matSubfloor = makeMat('mat_floor_subfloor', 'stone_mineral', {
        color: pal.subfloor, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matJoist = makeMat('mat_floor_joist', 'wood_natural', {
        color: pal.joist, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matBrass = makeMat('mat_floor_brass', 'metal_hardware', {
        color: brassHex, roughness: roughMetal, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matVentDark = makeMat('mat_floor_vent_cavity', 'secondary_trim', {
        color: '#23262B', roughness: 0.86, metalness: 0.08
    });
    const matLed = makeMat('mat_floor_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.0,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.0,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const stampDecalMat = makeCanvasDecal('mat_floor_stamp_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B2B1C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.58);
        ctx2d.lineTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.72, h * 0.58);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3B2B1C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('2M OAK', w * 0.5, h * 0.76, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
        const bHex = rHex(applied.accentColor, p.brass);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_floor_wood_primary) matByName.mat_floor_wood_primary.color.set(p.primary);
        if (matByName.mat_floor_wood_mid) matByName.mat_floor_wood_mid.color.set(p.mid);
        if (matByName.mat_floor_wood_dark) matByName.mat_floor_wood_dark.color.set(p.dark);
        if (matByName.mat_floor_wood_border) matByName.mat_floor_wood_border.color.set(p.border);
        if (matByName.mat_floor_subfloor) matByName.mat_floor_subfloor.color.set(p.subfloor);
        if (matByName.mat_floor_joist) matByName.mat_floor_joist.color.set(p.joist);
        if (matByName.mat_floor_brass) matByName.mat_floor_brass.color.set(bHex);
        if (matByName.mat_floor_led) {
            matByName.mat_floor_led.color.set(lHex);
            setDayEmissive(matByName.mat_floor_led, lHex, 0.0);
            setNightEmissive(matByName.mat_floor_led, lHex, 1.45);
        }
    });

    // 1. Structural Subfloor Slab & Grout Bed (locked 2.000m x 2.000m flat mating faces)
    const subfloorY = -L.plankH - L.subfloorH * 0.5;
    const subfloor = markNamedPart(makeMesh(
        'floor_subfloor_slab',
        makeRoundedBox(L.tileW, L.subfloorH, L.tileD, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSubfloor
    ));
    subfloor.position.set(0, subfloorY, 0);
    animGroup.add(subfloor);

    const groutBed = markNamedPart(makeMesh(
        'floor_underlayment_bed',
        makeRoundedBox(L.tileW - 0.008, L.groutH, L.tileD - 0.008, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matVentDark
    ));
    groutBed.position.set(0, -L.plankH + L.groutH * 0.35, 0);
    animGroup.add(groutBed);

    // 2. Underside Timber Joists, Cross-Bridging & Corner Brackets
    const joistY = -L.plankH - L.subfloorH - L.joistH * 0.5 + 0.006;
    const joistGeo = makeRoundedBox(L.joistW, L.joistH + 0.006, L.tileD - 0.04, 0.008, 1, 2.5);
    for (const [idx, jx] of [-0.72, 0.0, 0.72].entries()) {
        const joist = markNamedPart(makeMesh(`floor_joist_${idx + 1}`, joistGeo, matJoist));
        joist.position.set(jx, joistY, 0);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const bridgeSpan = 0.72 - L.joistW - 0.004;
    const bridgeGeo = makeRoundedBox(bridgeSpan, L.joistH * 0.62, 0.048, 0.006, 1, 2.5);
    for (const [zi, bz] of [-0.52, 0.52].entries()) {
        for (const [xi, bx] of [-0.36, 0.36].entries()) {
            const bridge = makeMesh(`floor_bridging_${zi + 1}_${xi + 1}`, bridgeGeo, matJoist);
            bridge.position.set(bx, joistY + L.joistH * 0.14, bz);
            animGroup.add(bridge);
        }
    }
    bridgeGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.014, 0.11, 0.004, 1, 2.6));
    for (const [ci, [cx, cz]] of [[-0.86, -0.86], [0.86, -0.86], [-0.86, 0.86], [0.86, 0.86]].entries()) {
        const br = makeMesh(`floor_under_bracket_${ci + 1}`, bracketGeo, matBrass);
        br.position.set(cx, -L.plankH - L.subfloorH - 0.005, cz);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    // 3. Optional Perimeter Mitered Oak Border & Brass Inlay Frame
    if (hasBorder) {
        const outerEdge = 1.0;
        const longSpan = L.tileW;
        const shortSpan = L.tileD - L.borderW * 2 - 0.004;
        const borderLongGeo = makeRoundedBox(longSpan, L.plankH, L.borderW - 0.002, 0.0035, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] });
        const borderShortGeo = makeRoundedBox(L.borderW - 0.002, L.plankH, shortSpan, 0.0035, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] });

        for (const [si, sgn] of [-1, 1].entries()) {
            const bZ = markNamedPart(makeMesh(`floor_border_z_${si + 1}`, borderLongGeo, matWoodBorder));
            bZ.position.set(0, -L.plankH * 0.5, sgn * (outerEdge - L.borderW * 0.5));
            animGroup.add(bZ);

            const bX = markNamedPart(makeMesh(`floor_border_x_${si + 1}`, borderShortGeo, matWoodBorder));
            bX.position.set(sgn * (outerEdge - L.borderW * 0.5), -L.plankH * 0.5, 0);
            animGroup.add(bX);
        }
        borderLongGeo.dispose();
        borderShortGeo.dispose();

        if (hasBrass) {
            const inlayOffset = outerEdge - L.borderW - L.brassStripW * 0.5 - 0.001;
            const inlayLenX = inlayOffset * 2 - L.brassStripW - 0.004;
            const inlayLenZ = inlayOffset * 2 + L.brassStripW;
            const brassLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(inlayLenZ, L.plankH - 0.0015, L.brassStripW, 0.002, 1, 2.6));
            const brassShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brassStripW, L.plankH - 0.0015, inlayLenX, 0.002, 1, 2.6));
            for (const [bi, sgn] of [-1, 1].entries()) {
                const stripZ = markNamedPart(makeMesh(`floor_brass_inlay_z_${bi + 1}`, brassLongGeo, matBrass));
                stripZ.position.set(0, -L.plankH * 0.5 - 0.0008, sgn * inlayOffset);
                animGroup.add(stripZ);

                const stripX = markNamedPart(makeMesh(`floor_brass_inlay_x_${bi + 1}`, brassShortGeo, matBrass));
                stripX.position.set(sgn * inlayOffset, -L.plankH * 0.5 - 0.0008, 0);
                animGroup.add(stripX);
            }
            brassLongGeo.dispose();
            brassShortGeo.dispose();

            const cornerPos = outerEdge - L.borderW * 0.5;
            const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.plankH - 0.003, 0.082, 0.003, 1, 2.6));
            let stampHost = null;
            for (const [mi, [mx, mz]] of [[-cornerPos, -cornerPos], [cornerPos, -cornerPos], [-cornerPos, cornerPos], [cornerPos, cornerPos]].entries()) {
                const med = makeMesh(`floor_corner_medallion_${mi + 1}`, medallionGeo, matBrass);
                med.position.set(mx, -L.plankH * 0.5 - 0.0025, mz);
                animGroup.add(med);
                if (mi === 0) stampHost = med;
            }
            medallionGeo.dispose();
            if (stampHost) {
                mountSurfaceDecal('floor_maker_stamp', stampHost, stampDecalMat, [0.064, 0.064], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false
                });
            }
        }
    }

    // 4. Exact Mathematical 3:1 Interlocking Herringbone Parquet Field (Zero Overlaps, Zero Overhang)
    const woodMats = [matWoodPrimary, matWoodPrimary, matWoodPrimary, matWoodMid, matWoodMid, matWoodDark];
    const kRatio = 3;
    const u = L.plankU;
    const gap = L.plankGap;
    const minBound = -L.innerHalf;
    const maxBound = L.innerHalf;
    const gridMax = Math.ceil(L.innerHalf / u) + kRatio + 1;
    const nRange = Math.ceil((gridMax * 2) / (2 * kRatio)) + 1;

    const ventMinX = L.ventX - L.ventW * 0.5 - 0.006;
    const ventMaxX = L.ventX + L.ventW * 0.5 + 0.006;
    const ventMinZ = L.ventZ - L.ventD * 0.5 - 0.006;
    const ventMaxZ = L.ventZ + L.ventD * 0.5 + 0.006;

    let plankIndex = 0;
    const addClippedPlank = (x0Raw, x1Raw, z0Raw, z1Raw, seedHash) => {
        const x0 = Math.max(minBound, x0Raw + gap * 0.5);
        const x1 = Math.min(maxBound, x1Raw - gap * 0.5);
        const z0 = Math.max(minBound, z0Raw + gap * 0.5);
        const z1 = Math.min(maxBound, z1Raw - gap * 0.5);
        const pw = x1 - x0;
        const pd = z1 - z0;
        if (pw < 0.018 || pd < 0.018) return;

        const cx = (x0 + x1) * 0.5;
        const cz = (z0 + z1) * 0.5;

        if (hasFloorVent) {
            const overlapsVent = (x1 > ventMinX && x0 < ventMaxX && z1 > ventMinZ && z0 < ventMaxZ);
            if (overlapsVent) {
                const subRects = [];
                if (x0 < ventMinX) subRects.push([x0, ventMinX, z0, z1]);
                if (x1 > ventMaxX) subRects.push([ventMaxX, x1, z0, z1]);
                const midX0 = Math.max(x0, ventMinX);
                const midX1 = Math.min(x1, ventMaxX);
                if (midX1 - midX0 > 0.018) {
                    if (z0 < ventMinZ) subRects.push([midX0, midX1, z0, ventMinZ]);
                    if (z1 > ventMaxZ) subRects.push([midX0, midX1, ventMaxZ, z1]);
                }
                for (let si = 0; si < subRects.length; si++) {
                    const r = subRects[si];
                    const sw = r[1] - r[0];
                    const sd = r[3] - r[2];
                    if (sw < 0.018 || sd < 0.018) continue;
                    plankIndex++;
                    const mat = woodMats[Math.abs(seedHash + si) % woodMats.length];
                    const microY = ((Math.abs(seedHash) % 3) - 1) * 0.00035;
                    const geo = makeRoundedBox(sw, L.plankH, sd, Math.min(0.0032, sw * 0.16, sd * 0.16), 1, 2.4);
                    const mesh = makeMesh(`parquet_plank_${plankIndex}`, geo, mat);
                    mesh.position.set((r[0] + r[1]) * 0.5, -L.plankH * 0.5 + microY, (r[2] + r[3]) * 0.5);
                    animGroup.add(mesh);
                    geo.dispose();
                }
                return;
            }
        }

        plankIndex++;
        const mat = woodMats[Math.abs(seedHash) % woodMats.length];
        const microY = ((Math.abs(seedHash) % 3) - 1) * 0.00035;
        const bevelR = Math.min(0.0034, pw * 0.16, pd * 0.16);
        const geo = makeRoundedBox(pw, L.plankH, pd, bevelR, 1, 2.4);
        const mesh = makeMesh(`parquet_plank_${plankIndex}`, geo, mat);
        mesh.position.set(cx, -L.plankH * 0.5 + microY, cz);
        animGroup.add(mesh);
        geo.dispose();
    };

    for (let n = -nRange; n <= nRange; n++) {
        for (let m = -gridMax; m <= gridMax; m++) {
            const hx = m + 2 * kRatio * n;
            const hashH = m * 17 + n * 31 + 7;
            addClippedPlank(hx * u, (hx + kRatio) * u, m * u, (m + 1) * u, hashH);

            const vx = m + 2 * kRatio * n;
            const hashV = m * 23 + n * 41 + 13;
            addClippedPlank(vx * u, (vx + 1) * u, (m + 1) * u, (m + 1 + kRatio) * u, hashV);
        }
    }

    // 5. Optional Recessed Brass Floor Register / HVAC Vent + Localized Night Guide Strip
    if (hasFloorVent) {
        const ventFrame = markNamedPart(makeMesh(
            'floor_vent_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.ventW, 0.024, L.ventD, 0.024, 0.018, 0.004, { upAxis: '+y' })),
            matBrass
        ));
        ventFrame.position.set(L.ventX, -0.012, L.ventZ);
        animGroup.add(ventFrame);

        const ventBack = makeMesh(
            'floor_vent_cavity',
            makeRoundedBox(L.ventW - 0.052, 0.006, L.ventD - 0.052, 0.002, 1, 2.4),
            matVentDark
        );
        ventBack.position.set(L.ventX, -0.019, L.ventZ);
        animGroup.add(ventBack);

        const slatCount = 7;
        const slatSpanX = L.ventW - 0.068;
        const slatGeo = makeRoundedBox(0.012, 0.010, L.ventD - 0.054, 0.002, 1, 2.5);
        for (let i = 0; i < slatCount; i++) {
            const t = slatCount > 1 ? i / (slatCount - 1) : 0.5;
            const slat = makeMesh(`floor_vent_slat_${i + 1}`, slatGeo, matBrass);
            slat.position.set(L.ventX - slatSpanX * 0.5 + t * slatSpanX, -0.007, L.ventZ);
            slat.rotation.z = 0.24;
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const ledStrip = markNamedPart(makeMesh(
            'floor_vent_night_strip',
            makeRoundedBox(L.ventW - 0.064, 0.005, 0.008, 0.002, 1, 2.4),
            matLed,
            false
        ));
        ledStrip.position.set(L.ventX, -0.014, L.ventZ - L.ventD * 0.5 + 0.032);
        animGroup.add(ledStrip);
    }

    // 6. Modular 2m Snap Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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