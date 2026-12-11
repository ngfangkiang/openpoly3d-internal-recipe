// Asset: herringbone_wood_floor_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m grid-locked top-center architectural herringbone parquet floor module.
// True 45-degree 3:1 clipped herringbone planks, mitered border, brass inlays, and under-floor joists.

export const meta = {
    id: 'herringbone_wood_floor_tile',
    name: 'Herringbone Wood Floor Tile',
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
        colorway: { type: 'select', group: 'style', default: 'honey_oak', options: ['honey_oak', 'smoked_walnut', 'nordic_ash', 'mahogany_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.18, step: 0.02 },
        plankDensity: { type: 'select', group: 'proportion', default: 'classic', options: ['wide_plank', 'classic', 'fine_parquet'] },
        borderStyle: { type: 'select', group: 'structure', default: 'brass_inlay', options: ['flush_edge', 'mitered_frame', 'brass_inlay'] },
        hasFloorAccentStrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Honey Oak Brass Inlay', values: { colorway: 'honey_oak', accentColor: '', slabThickness: 0.12, plankDensity: 'classic', borderStyle: 'brass_inlay', hasFloorAccentStrip: true, nightMode: false } },
        compact_min: { label: 'Nordic Ash Flush Plank', values: { colorway: 'nordic_ash', accentColor: '', slabThickness: 0.08, plankDensity: 'wide_plank', borderStyle: 'flush_edge', hasFloorAccentStrip: false, nightMode: false } },
        grand_max: { label: 'Mahogany Manor Fine Parquet', values: { colorway: 'mahogany_manor', accentColor: '', slabThickness: 0.18, plankDensity: 'fine_parquet', borderStyle: 'brass_inlay', hasFloorAccentStrip: true, nightMode: false } },
        night_or_state: { label: 'Smoked Walnut Night Cove', values: { colorway: 'smoked_walnut', accentColor: '#FF9E2C', slabThickness: 0.14, plankDensity: 'classic', borderStyle: 'mitered_frame', hasFloorAccentStrip: true, nightMode: true } },
        alt_silhouette: { label: 'Walnut Mitered Wide Plank', values: { colorway: 'smoked_walnut', accentColor: '#00E5FF', slabThickness: 0.10, plankDensity: 'wide_plank', borderStyle: 'mitered_frame', hasFloorAccentStrip: false, nightMode: false } }
    },
    relatedAssets: ['wainscoted_interior_wall', 'parquet_stair_landing_2m', 'oak_skirting_corner_post', 'brass_floor_vent_grate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_oak', 'smoked_walnut', 'nordic_ash', 'mahogany_manor'], 'honey_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.08, 0.18, 0.12);
    const plankDensity = pick(options.plankDensity, ['wide_plank', 'classic', 'fine_parquet'], 'classic');
    const borderStyle = pick(options.borderStyle, ['flush_edge', 'mitered_frame', 'brass_inlay'], 'brass_inlay');
    const hasFloorAccentStrip = options.hasFloorAccentStrip !== undefined ? Boolean(options.hasFloorAccentStrip) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, plankDensity, borderStyle, hasFloorAccentStrip, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        honey_oak: { light: '#C8965E', mid: '#AE7B46', dark: '#926334', border: '#7A4F28', subfloor: '#3D3A36', joist: '#7D5B3A', brass: '#D4A24C', glow: '#FF9E2C' },
        smoked_walnut: { light: '#7A5942', mid: '#624431', dark: '#4B3324', border: '#3A261A', subfloor: '#2F2C2A', joist: '#5B422E', brass: '#C89848', glow: '#FF9E2C' },
        nordic_ash: { light: '#D8C29F', mid: '#C5AC87', dark: '#AF956F', border: '#9A805C', subfloor: '#464442', joist: '#947B5B', brass: '#C7B07A', glow: '#7CD4FF' },
        mahogany_manor: { light: '#8E4934', mid: '#743726', dark: '#5B281B', border: '#461D13', subfloor: '#312A28', joist: '#5E3828', brass: '#D9A94E', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const PLANK_W_MAP = { wide_plank: 0.185, classic: 0.145, fine_parquet: 0.118 };
    const borderW = borderStyle === 'flush_edge' ? 0.0 : (borderStyle === 'brass_inlay' ? 0.132 : 0.112);
    const inlayW = borderStyle === 'brass_inlay' ? 0.018 : 0.0;
    const outerHalf = 0.996;
    const innerHalf = outerHalf - borderW - (inlayW > 0 ? inlayW + 0.006 : 0.0);

    const L = strictLayout({
        tileSize: 2.0,
        outerHalf,
        innerHalf,
        slabH: slabThickness,
        plankH: 0.022,
        subfloorH: Math.max(0.028, slabThickness * 0.48),
        joistH: Math.max(0.024, slabThickness - 0.022 - Math.max(0.028, slabThickness * 0.48)),
        plankW: PLANK_W_MAP[plankDensity] || 0.145,
        plankRatio: 3,
        plankGap: 0.004,
        borderW,
        inlayW,
        bevel: 0.0028
    });

    const matWoodLight = makeMat('mat_wood_light', 'wood_natural', {
        color: pal.light, roughness: 0.66, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoAxis: 'y', aoYRange: [-L.slabH, 0]
    });
    const matWoodMid = makeMat('mat_wood_mid', 'wood_natural', {
        color: pal.mid, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoAxis: 'y', aoYRange: [-L.slabH, 0]
    });
    const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', {
        color: pal.dark, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoAxis: 'y', aoYRange: [-L.slabH, 0]
    });
    const matWoodBorder = makeMat('mat_wood_border', 'secondary_trim', {
        color: pal.border, roughness: 0.62, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoAxis: 'y', aoYRange: [-L.slabH, 0]
    });
    const matSubfloor = makeMat('mat_subfloor_core', 'stone_mineral', {
        color: pal.subfloor, roughness: 0.88, metalness: 0.02,
        aoAxis: 'y', aoYRange: [-L.slabH, 0]
    });
    const matJoist = makeMat('mat_joist_timber', 'primary_surface', {
        color: pal.joist, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoAxis: 'y', aoYRange: [-L.slabH, 0]
    });
    const matBrass = makeMat('mat_brass_inlay', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matGlow = makeMat('mat_cove_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_mill_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#C9B28F';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D8C29F';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('MOD-2000 PARQUET', w * 0.5, 92, w - 44);
        ctx.font = '24px monospace';
        ctx.fillText('HERRINGBONE GRADE-A', w * 0.5, 148, w - 44);
        ctx.fillText('SNAP 2.00M · KILN DRIED', w * 0.5, 196, w - 44);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wood_light) matByName.mat_wood_light.color.set(p.light);
        if (matByName.mat_wood_mid) matByName.mat_wood_mid.color.set(p.mid);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.dark);
        if (matByName.mat_wood_border) matByName.mat_wood_border.color.set(p.border);
        if (matByName.mat_subfloor_core) matByName.mat_subfloor_core.color.set(p.subfloor);
        if (matByName.mat_joist_timber) matByName.mat_joist_timber.color.set(p.joist);
        if (matByName.mat_brass_inlay) matByName.mat_brass_inlay.color.set(p.brass);
        if (matByName.mat_cove_glow) {
            matByName.mat_cove_glow.color.set(g);
            setDayEmissive(matByName.mat_cove_glow, g, 0.15);
            setNightEmissive(matByName.mat_cove_glow, g, 1.45);
        }
    });

    // 1. Primary Structural Subfloor Slab (exact 2.000m x 2.000m flat mating edges on X & Z)
    const subfloorTopY = -L.plankH + 0.002;
    const subfloorGeo = makeRoundedBox(L.tileSize, L.subfloorH, L.tileSize, 0.004, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const subfloorMesh = markNamedPart(makeMesh('floor_subfloor_slab', subfloorGeo, matSubfloor));
    subfloorMesh.position.set(0, subfloorTopY - L.subfloorH * 0.5, 0);
    animGroup.add(subfloorMesh);
    subfloorGeo.dispose();

    // 2. Underside Timber Joists, Perimeter Sleeper Rails & Corner Joinery Plates
    const joistCenterY = subfloorTopY - L.subfloorH - L.joistH * 0.5 + 0.004;
    const joistGeo = makeRoundedBox(1.94, L.joistH + 0.004, 0.088, 0.006, 1, 2.4);
    const joistZs = [-0.84, -0.28, 0.28, 0.84];
    for (let i = 0; i < joistZs.length; i++) {
        const joist = markNamedPart(makeMesh(`under_joist_${i + 1}`, joistGeo, matJoist));
        joist.position.set(0, joistCenterY, joistZs[i]);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const battenGeo = makeRoundedBox(0.072, L.joistH * 0.78, 1.78, 0.006, 1, 2.4);
    for (const [tag, bx] of [['l', 0.84], ['r', -0.84]]) {
        const batten = markNamedPart(makeMesh(`under_sleeper_${tag}`, battenGeo, matJoist));
        batten.position.set(bx, joistCenterY + L.joistH * 0.08, 0);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.012, 0.11, 0.003, 1, 2.5));
    const cornerCoords = [[0.84, 0.84, 'fl'], [-0.84, 0.84, 'fr'], [0.84, -0.84, 'bl'], [-0.84, -0.84, 'br']];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [cx, cz, ctag] = cornerCoords[i];
        const plate = makeMesh(`under_corner_plate_${ctag}`, bracketGeo, matBrass);
        plate.position.set(cx, joistCenterY - L.joistH * 0.5 - 0.002, cz);
        animGroup.add(plate);
    }
    bracketGeo.dispose();

    mountSurfaceDecal('under_mill_stamp', subfloorMesh, matStampDecal, [0.46, 0.23], {
        face: '-y', surfaceOffset: 0.0045, offsetUV: [0, 0]
    });

    // 3. Analytical 2D Sutherland-Hodgman Clipper for 45-Degree 3:1 Herringbone Parquet Field
    const clipPolyToSquare = (poly, halfBound) => {
        const edges = [
            { inside: (p) => p[0] >= -halfBound, intersect: (a, b) => { const t = (-halfBound - a[0]) / (b[0] - a[0]); return [-halfBound, a[1] + t * (b[1] - a[1])]; } },
            { inside: (p) => p[0] <= halfBound, intersect: (a, b) => { const t = (halfBound - a[0]) / (b[0] - a[0]); return [halfBound, a[1] + t * (b[1] - a[1])]; } },
            { inside: (p) => p[1] >= -halfBound, intersect: (a, b) => { const t = (-halfBound - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), -halfBound]; } },
            { inside: (p) => p[1] <= halfBound, intersect: (a, b) => { const t = (halfBound - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), halfBound]; } }
        ];
        let out = poly;
        for (let e = 0; e < edges.length; e++) {
            const input = out;
            out = [];
            if (input.length === 0) break;
            let prev = input[input.length - 1];
            for (let i = 0; i < input.length; i++) {
                const curr = input[i];
                const currIn = edges[e].inside(curr);
                const prevIn = edges[e].inside(prev);
                if (currIn) {
                    if (!prevIn) out.push(edges[e].intersect(prev, curr));
                    out.push(curr);
                } else if (prevIn) {
                    out.push(edges[e].intersect(prev, curr));
                }
                prev = curr;
            }
        }
        return out;
    };

    const polyArea2 = (pts) => {
        let a = 0;
        for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            const q = pts[(i + 1) % pts.length];
            a += p[0] * q[1] - q[0] * p[1];
        }
        return a * 0.5;
    };

    const woodMats = [matWoodLight, matWoodMid, matWoodDark];
    const cos45 = Math.SQRT1_2;
    const sin45 = Math.SQRT1_2;
    const halfGap = L.plankGap * 0.5;
    const maxDiag = Math.ceil((L.innerHalf * 2.9) / L.plankW) + 2;
    const maxBand = Math.ceil(maxDiag / (L.plankRatio * 2)) + 2;

    const addHerringbonePlank = (u0, v0, u1, v1, idx) => {
        const raw = [
            [u0 + halfGap, v0 + halfGap],
            [u1 - halfGap, v0 + halfGap],
            [u1 - halfGap, v1 - halfGap],
            [u0 + halfGap, v1 - halfGap]
        ];
        const rotPts = raw.map(([u, v]) => [u * cos45 - v * sin45, u * sin45 + v * cos45]);
        const clipped = clipPolyToSquare(rotPts, L.innerHalf);
        if (clipped.length < 3) return false;
        const area = polyArea2(clipped);
        if (Math.abs(area) < 0.0028) return false;
        const ccw = area > 0 ? clipped : clipped.slice().reverse();

        const plankGeo = makeBeveledExtrude(ccw, L.plankH, L.bevel, {
            axis: 'y', bevelSegments: 1, cornerRadius: 0, creaseDeg: 40
        });
        const toneIdx = Math.floor(rand() * 3) % 3;
        const plankMesh = makeMesh(`parquet_plank_${idx}`, plankGeo, woodMats[toneIdx]);
        const microY = -rand() * 0.0010;
        plankMesh.position.set(0, -L.plankH * 0.5 + microY, 0);
        animGroup.add(plankMesh);
        plankGeo.dispose();
        return true;
    };

    let plankCount = 0;
    for (let m = -maxBand; m <= maxBand; m++) {
        for (let k = -maxDiag; k <= maxDiag; k++) {
            const cx = k + L.plankRatio * m;
            const cy = k - L.plankRatio * m;
            if (addHerringbonePlank(cx * L.plankW, cy * L.plankW, (cx + L.plankRatio) * L.plankW, (cy + 1) * L.plankW, plankCount + 1)) {
                plankCount++;
            }
            if (addHerringbonePlank(cx * L.plankW, (cy + 1) * L.plankW, (cx + 1) * L.plankW, (cy + 1 + L.plankRatio) * L.plankW, plankCount + 1)) {
                plankCount++;
            }
        }
    }

    // 4. Optional Mitered Perimeter Border Frame & Brushed Brass Inlay Channel
    if (borderStyle !== 'flush_edge') {
        const bOuter = L.outerHalf;
        const bInner = L.outerHalf - L.borderW;
        const miterPolys = [
            { name: 'border_rail_front', pts: [[-bOuter, bOuter], [bOuter, bOuter], [bInner, bInner], [-bInner, bInner]] },
            { name: 'border_rail_back', pts: [[-bInner, -bInner], [bInner, -bInner], [bOuter, -bOuter], [-bOuter, -bOuter]] },
            { name: 'border_rail_left', pts: [[bInner, -bInner], [bOuter, -bOuter], [bOuter, bOuter], [bInner, bInner]] },
            { name: 'border_rail_right', pts: [[-bOuter, -bOuter], [-bInner, -bInner], [-bInner, bInner], [-bOuter, bOuter]] }
        ];
        for (let i = 0; i < miterPolys.length; i++) {
            const mp = miterPolys[i];
            const a = polyArea2(mp.pts);
            const ccw = a > 0 ? mp.pts : mp.pts.slice().reverse();
            const railGeo = makeBeveledExtrude(ccw, L.plankH, L.bevel, {
                axis: 'y', bevelSegments: 1, cornerRadius: 0, creaseDeg: 40
            });
            const railMesh = markNamedPart(makeMesh(mp.name, railGeo, matWoodBorder));
            railMesh.position.set(0, -L.plankH * 0.5 - 0.0002, 0);
            animGroup.add(railMesh);
            railGeo.dispose();
        }

        if (borderStyle === 'brass_inlay') {
            const inOuter = bInner - 0.003;
            const inInner = inOuter - L.inlayW;
            const inlayPolys = [
                { name: 'brass_inlay_front', pts: [[-inOuter, inOuter], [inOuter, inOuter], [inInner, inInner], [-inInner, inInner]] },
                { name: 'brass_inlay_back', pts: [[-inInner, -inInner], [inInner, -inInner], [inOuter, -inOuter], [-inOuter, -inOuter]] },
                { name: 'brass_inlay_left', pts: [[inInner, -inInner], [inOuter, -inOuter], [inOuter, inOuter], [inInner, inInner]] },
                { name: 'brass_inlay_right', pts: [[-inOuter, -inOuter], [-inInner, -inInner], [-inInner, inInner], [-inOuter, inOuter]] }
            ];
            for (let i = 0; i < inlayPolys.length; i++) {
                const ip = inlayPolys[i];
                const a = polyArea2(ip.pts);
                const ccw = a > 0 ? ip.pts : ip.pts.slice().reverse();
                const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ccw, L.plankH - 0.002, 0.0018, {
                    axis: 'y', bevelSegments: 1, cornerRadius: 0
                }));
                const barMesh = markNamedPart(makeMesh(ip.name, barGeo, matBrass));
                barMesh.position.set(0, -L.plankH * 0.5 - 0.0008, 0);
                animGroup.add(barMesh);
                barGeo.dispose();
            }

            const rosetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.008, 0.046, 0.002, 1, 2.5));
            const rPos = bInner + L.borderW * 0.5;
            const rosettes = [[rPos, rPos, 'fl'], [-rPos, rPos, 'fr'], [rPos, -rPos, 'bl'], [-rPos, -rPos, 'br']];
            for (let i = 0; i < rosettes.length; i++) {
                const [rx, rz, rtag] = rosettes[i];
                const ros = makeMesh(`brass_corner_rosette_${rtag}`, rosetteGeo, matBrass);
                ros.position.set(rx, -0.0036, rz);
                ros.rotation.y = Math.PI * 0.25;
                animGroup.add(ros);
            }
            rosetteGeo.dispose();
        }
    }

    // 5. Optional Recessed Architectural Guide Light Strips (localized < 2% emissive surface)
    if (hasFloorAccentStrip) {
        const stripZ = borderStyle === 'flush_edge' ? 0.94 : (L.outerHalf - L.borderW * 0.5);
        const housingGeo = makeRoundedBox(0.66, 0.012, 0.022, 0.002, 1, 2.5);
        const lensGeo = makeRoundedBox(0.62, 0.006, 0.012, 0.001, 1, 2.2);
        for (const [stag, sgn] of [['front', 1], ['back', -1]]) {
            const housing = markNamedPart(makeMesh(`floor_cove_housing_${stag}`, housingGeo, matBrass));
            housing.position.set(0, -0.0056, sgn * stripZ);
            const lens = markNamedPart(makeMesh(`floor_cove_strip_${stag}`, lensGeo, matGlow, false));
            lens.position.set(0, -0.0024, sgn * stripZ);
            animGroup.add(housing, lens);
        }
        housingGeo.dispose();
        lensGeo.dispose();
    }

    // 6. Standard 2.0m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_tile', type: 'box', parentNode: animGroup, layer: 'architecture' });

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