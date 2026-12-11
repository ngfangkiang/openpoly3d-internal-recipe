// Asset: curved_sewer_tunnel | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 90-degree vaulted curved sewer tunnel (6.0m x 6.0m modular grid, flowing caustic channel, catwalks, pipes & bulkhead lamps)
export const meta = {
    id: 'curved_sewer_tunnel',
    name: 'Curved Sewer Tunnel',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'curved_tunnel_90deg', 'tiling_surface'],
    sceneTags: ['sewer', 'tunnel', 'curved', 'underground', 'drainage', 'brick', 'modular', 'pipe'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brick', options: ['victorian_brick', 'municipal_concrete', 'toxic_undercity'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasSidewalkRail: { type: 'boolean', group: 'structure', default: true },
        hasVaultRoof: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Victorian Brick Bend', values: { colorway: 'victorian_brick', accentColor: '', archHeight: 3.0, ribCount: 5, hasSidewalkRail: true, hasVaultRoof: true, nightMode: false } },
        compact_min: { label: 'Low Bare Culvert', values: { colorway: 'municipal_concrete', accentColor: '', archHeight: 2.6, ribCount: 4, hasSidewalkRail: false, hasVaultRoof: true, nightMode: false } },
        grand_max: { label: 'Grand Vaulted Conduit', values: { colorway: 'victorian_brick', accentColor: '', archHeight: 3.4, ribCount: 6, hasSidewalkRail: true, hasVaultRoof: true, nightMode: false } },
        night_or_state: { label: 'Toxic Undercity Night', values: { colorway: 'toxic_undercity', accentColor: '#39FF14', archHeight: 3.2, ribCount: 5, hasSidewalkRail: true, hasVaultRoof: true, nightMode: true } },
        alt_silhouette: { label: 'Open Cutaway Canal', values: { colorway: 'municipal_concrete', accentColor: '#FF9E2C', archHeight: 2.8, ribCount: 5, hasSidewalkRail: true, hasVaultRoof: false, nightMode: false } }
    },
    relatedAssets: ['straight_sewer_tunnel', 'sewer_junction_chamber', 'industrial_sluice_gate', 'street_manhole_access'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brick', 'municipal_concrete', 'toxic_undercity'], 'victorian_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.6, 3.4, 3.0);
    const ribCount = clampInt(options.ribCount, 4, 6, 5);
    const hasSidewalkRail = options.hasSidewalkRail !== undefined ? Boolean(options.hasSidewalkRail) : true;
    const hasVaultRoof = options.hasVaultRoof !== undefined ? Boolean(options.hasVaultRoof) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasSidewalkRail, hasVaultRoof, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_brick: {
            wall: '#7C4B3B', trim: '#5B626E', base: '#454B54', walkway: '#7A8089',
            iron: '#363E47', brass: '#C89844', water: '#2A6E5C', lamp: '#FF9E2C', hazard: '#E5A93B'
        },
        municipal_concrete: {
            wall: '#767E88', trim: '#545C66', base: '#3E444D', walkway: '#8B929B',
            iron: '#3A424C', brass: '#B58940', water: '#2B6875', lamp: '#FFD166', hazard: '#F2C94C'
        },
        toxic_undercity: {
            wall: '#4D5954', trim: '#38423F', base: '#2B3230', walkway: '#5D6863',
            iron: '#2F363B', brass: '#9E8242', water: '#2D8A4E', lamp: '#39FF14', hazard: '#39FF14'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brick;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bendR: 3.0,
        cx: 3.0,
        cz: -3.0,
        baseH: 0.18,
        channelHalfW: 0.78,
        walkwayW: 0.68,
        walkwayY: 0.56,
        waterY: 0.34,
        wallThick: 0.36,
        innerSpanHalf: 1.46,
        outerSpanHalf: 1.82,
        springY: 1.48,
        archH: archHeight,
        crownOuterY: archHeight + 0.34,
        ribDepth: 0.14,
        ribWidth: 0.24
    });

    const rPipe = 0.085;
    const rRail = 0.026;
    const rManhole = 0.52;
    const rValve = 0.17;
    const rLamp = 0.075;

    const causticTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42,
        colorRamp: ['#143B34', pal.water, '#78D6B5', '#D6FFF0']
    });

    const matWall = makeMat('mat_sewer_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.crownOuterY]
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.83, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.crownOuterY]
    });
    const matBase = makeMat('mat_sewer_base', 'stone_mineral', {
        color: pal.base, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matWalkway = makeMat('mat_sewer_walkway', 'stone_mineral', {
        color: pal.walkway, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, map: causticTex, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.88,
        emissive: colorway === 'toxic_undercity' ? lampHex : pal.water,
        emissiveIntensity: nightMode ? (colorway === 'toxic_undercity' ? 0.55 : 0.22) : 0.08,
        dayEmissive: colorway === 'toxic_undercity' ? lampHex : pal.water,
        dayEmissiveIntensity: 0.08,
        nightEmissive: colorway === 'toxic_undercity' ? lampHex : pal.water,
        nightEmissiveIntensity: colorway === 'toxic_undercity' ? 0.55 : 0.22
    });
    registerMaterialEffect(matWater, { scrollUV: [0.0, 0.32], pulseHz: 0.45, pulseAmpRange: [0.85, 1.0] });

    const matLamp = makeMat('mat_sewer_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_sewer_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i - 18, 42);
            ctx.lineTo(i - 40, 42);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i, h - 42);
            ctx.lineTo(i + 22, h - 42);
            ctx.lineTo(i - 18, h);
            ctx.lineTo(i - 40, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 50, w - 24, h - 100);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SECTOR 04-B', w * 0.5, h * 0.48, w - 48);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('DRAINAGE CONDUIT', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brick;
        const g = rHex(applied.accentColor, p.lamp);
        const isToxic = applied.colorway === 'toxic_undercity';
        if (matByName.mat_sewer_wall) matByName.mat_sewer_wall.color.set(p.wall);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_base) matByName.mat_sewer_base.color.set(p.base);
        if (matByName.mat_sewer_walkway) matByName.mat_sewer_walkway.color.set(p.walkway);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            setDayEmissive(matByName.mat_sewer_water, isToxic ? g : p.water, 0.08);
            setNightEmissive(matByName.mat_sewer_water, isToxic ? g : p.water, isToxic ? 0.55 : 0.22);
        }
        if (matByName.mat_sewer_lamp) {
            matByName.mat_sewer_lamp.color.set(g);
            setDayEmissive(matByName.mat_sewer_lamp, g, 0.28);
            setNightEmissive(matByName.mat_sewer_lamp, g, 1.65);
        }
    });

    const evalArc = (t, radOffset = 0, yVal = 0) => {
        const theta = Math.PI - t * (Math.PI * 0.5);
        const r = L.bendR + radOffset;
        return [L.cx + r * Math.cos(theta), yVal, L.cz + r * Math.sin(theta)];
    };

    const evalYaw = (t) => t * (Math.PI * 0.5);

    const makeArcPath = (steps, radOffset = 0, yVal = 0) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) pts.push(evalArc(i / steps, radOffset, yVal));
        return pts;
    };

    const centerPath = makeArcPath(16, 0, 0);

    // 1. Primary 6.0m x 6.0m Foundation Slab (locks exact 6.000m modular footprint)
    const foundationSlab = markNamedPart(makeMesh(
        'sewer_foundation_slab',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matBase
    ));
    foundationSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(foundationSlab);

    // Corner earth/masonry footing pads on inner (+X, -Z) and outer (-X, +Z) corners for top-down polish
    const cornerInner = makeMesh('sewer_corner_pad_inner', makeRoundedBox(1.15, 0.14, 1.15, 0.025, 1, 2.5), matTrim);
    cornerInner.position.set(L.halfSnap - 0.62, L.baseH + 0.06, -L.halfSnap + 0.62);
    animGroup.add(cornerInner);

    const cornerOuter = makeMesh('sewer_corner_pad_outer', makeRoundedBox(1.45, 0.14, 1.45, 0.03, 1, 2.5), matTrim);
    cornerOuter.position.set(-L.halfSnap + 0.78, L.baseH + 0.06, L.halfSnap - 0.78);
    animGroup.add(cornerOuter);

    // 2. Curved Sewage Channel Bed & Flowing Caustic Water Surface
    const bedProfile = [
        [L.baseH - 0.01, -L.channelHalfW - 0.06],
        [L.baseH + 0.05, -L.channelHalfW - 0.06],
        [L.baseH + 0.05, L.channelHalfW + 0.06],
        [L.baseH - 0.01, L.channelHalfW + 0.06]
    ];
    const bedGeo = makeLoftSurface(centerPath, [{ t: 0, profile: bedProfile }, { t: 1, profile: bedProfile }], {
        tubularSeg: 14, normalHint: [0, 1, 0]
    });
    const channelBed = markNamedPart(makeMesh('sewer_channel_bed', bedGeo, matBase));
    animGroup.add(channelBed);

    const waterProfile = [
        [L.waterY - 0.04, -L.channelHalfW - 0.02],
        [L.waterY, -L.channelHalfW - 0.02],
        [L.waterY, L.channelHalfW + 0.02],
        [L.waterY - 0.04, L.channelHalfW + 0.02]
    ];
    const waterGeo = makeLoftSurface(centerPath, [{ t: 0, profile: waterProfile }, { t: 1, profile: waterProfile }], {
        tubularSeg: 14, normalHint: [0, 1, 0]
    });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.receiveShadow = false;
    animGroup.add(waterMesh);

    // 3. Curved Catwalks & Chamfered Curb Lips (Inner & Outer sides)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'outer' : 'inner';
        const vNear = sgn * L.channelHalfW;
        const vFar = sgn * (L.innerSpanHalf + 0.04);
        const vMin = Math.min(vNear, vFar);
        const vMax = Math.max(vNear, vFar);

        const walkProfile = [
            [L.baseH - 0.01, vMin],
            [L.walkwayY, vMin],
            [L.walkwayY, vMax],
            [L.baseH - 0.01, vMax]
        ];
        const walkGeo = makeLoftSurface(centerPath, [{ t: 0, profile: walkProfile }, { t: 1, profile: walkProfile }], {
            tubularSeg: 14, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`sewer_walkway_${tag}`, walkGeo, matWalkway)));

        const curbV0 = sgn * (L.channelHalfW - 0.02);
        const curbV1 = sgn * (L.channelHalfW + 0.14);
        const curbProfile = [
            [L.walkwayY - 0.02, Math.min(curbV0, curbV1)],
            [L.walkwayY + 0.045, Math.min(curbV0, curbV1)],
            [L.walkwayY + 0.045, Math.max(curbV0, curbV1)],
            [L.walkwayY - 0.02, Math.max(curbV0, curbV1)]
        ];
        const curbGeo = makeLoftSurface(centerPath, [{ t: 0, profile: curbProfile }, { t: 1, profile: curbProfile }], {
            tubularSeg: 14, normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh(`sewer_curb_${tag}`, curbGeo, matTrim));

        // Lower curved masonry side walls (y: baseH .. springY)
        const wInner = sgn * L.innerSpanHalf;
        const wOuter = sgn * L.outerSpanHalf;
        const wallProfile = [
            [L.baseH - 0.01, Math.min(wInner, wOuter)],
            [L.springY + 0.02, Math.min(wInner, wOuter)],
            [L.springY + 0.02, Math.max(wInner, wOuter)],
            [L.baseH - 0.01, Math.max(wInner, wOuter)]
        ];
        const wallGeo = makeLoftSurface(centerPath, [{ t: 0, profile: wallProfile }, { t: 1, profile: wallProfile }], {
            tubularSeg: 14, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`sewer_wall_${tag}`, wallGeo, matWall)));

        // Exterior plinth ledge along outer & inner lower wall bases
        const plinthV0 = sgn * (L.outerSpanHalf - 0.02);
        const plinthV1 = sgn * (L.outerSpanHalf + 0.16);
        const plinthProfile = [
            [L.baseH - 0.01, Math.min(plinthV0, plinthV1)],
            [L.baseH + 0.34, Math.min(plinthV0, plinthV1)],
            [L.baseH + 0.28, Math.max(plinthV0, plinthV1)],
            [L.baseH - 0.01, Math.max(plinthV0, plinthV1)]
        ];
        const plinthGeo = makeLoftSurface(centerPath, [{ t: 0, profile: plinthProfile }, { t: 1, profile: plinthProfile }], {
            tubularSeg: 14, normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh(`sewer_plinth_${tag}`, plinthGeo, matTrim));
    }

    // 4. Vaulted Brick Arch Roof OR Open Cutaway Canal Parapet Caps
    const archRiseInner = L.archH - L.springY;
    const archRiseOuter = L.crownOuterY - L.springY;

    if (hasVaultRoof) {
        const vaultProfile = [];
        const arcSegs = 10;
        for (let i = 0; i <= arcSegs; i++) {
            const a = (i / arcSegs) * Math.PI;
            vaultProfile.push([L.springY + Math.sin(a) * archRiseOuter, -Math.cos(a) * L.outerSpanHalf]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = (i / arcSegs) * Math.PI;
            vaultProfile.push([L.springY + Math.sin(a) * archRiseInner, -Math.cos(a) * L.innerSpanHalf]);
        }
        const vaultGeo = makeLoftSurface(centerPath, [{ t: 0, profile: vaultProfile }, { t: 1, profile: vaultProfile }], {
            tubularSeg: 14, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('sewer_vault_roof', vaultGeo, matWall)));

        // Top-down hero feature: Raised Manhole Access Shaft & Cast-Iron Grate at curve midpoint (t = 0.5)
        const mhPos = evalArc(0.5, 0, L.crownOuterY - 0.12);
        const collarProfile = [
            [0, 0], [rManhole + 0.14, 0], [rManhole + 0.14, 0.12],
            [rManhole + 0.06, 0.28], [rManhole - 0.04, 0.28], [0, 0.22]
        ];
        const mhCollar = markNamedPart(makeMesh('manhole_shaft_collar', makeLatheProfile(collarProfile, 16), matTrim));
        mhCollar.position.set(mhPos[0], mhPos[1], mhPos[2]);
        animGroup.add(mhCollar);

        const mhCover = markNamedPart(makeMesh('manhole_iron_cover', new THREE.CylinderGeometry(rManhole - 0.02, rManhole, 0.06, 16), matIron));
        mhCover.position.set(mhPos[0], mhPos[1] + 0.29, mhPos[2]);
        animGroup.add(mhCover);

        const mhRing = makeMesh('manhole_rim_ring', new THREE.TorusGeometry(rManhole - 0.08, 0.025, 6, 16), matBrass);
        mhRing.rotation.x = Math.PI * 0.5;
        mhRing.position.set(mhPos[0], mhPos[1] + 0.32, mhPos[2]);
        animGroup.add(mhRing);
    } else {
        // Open cutaway canal coping stone caps along both side walls
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'outer' : 'inner';
            const cV0 = sgn * (L.innerSpanHalf - 0.05);
            const cV1 = sgn * (L.outerSpanHalf + 0.06);
            const copingProfile = [
                [L.springY - 0.02, Math.min(cV0, cV1)],
                [L.springY + 0.14, Math.min(cV0, cV1)],
                [L.springY + 0.14, Math.max(cV0, cV1)],
                [L.springY - 0.02, Math.max(cV0, cV1)]
            ];
            const copingGeo = makeLoftSurface(centerPath, [{ t: 0, profile: copingProfile }, { t: 1, profile: copingProfile }], {
                tubularSeg: 14, normalHint: [0, 1, 0]
            });
            animGroup.add(markNamedPart(makeMesh(`sewer_parapet_${tag}`, copingGeo, matTrim)));
        }
    }

    // 5. Transverse Structural Arch Ribs & Exterior Buttresses (driven by ribCount)
    const ribArchPts = [];
    const ribSegs = 10;
    const ribOuterR = L.outerSpanHalf + L.ribDepth;
    const ribInnerR = L.innerSpanHalf - 0.06;
    const ribRiseOut = archRiseOuter + L.ribDepth;
    const ribRiseIn = archRiseInner - 0.06;
    for (let i = 0; i <= ribSegs; i++) {
        const a = (i / ribSegs) * Math.PI;
        ribArchPts.push([-Math.cos(a) * ribOuterR, Math.sin(a) * ribRiseOut]);
    }
    for (let i = ribSegs; i >= 0; i--) {
        const a = (i / ribSegs) * Math.PI;
        ribArchPts.push([-Math.cos(a) * ribInnerR, Math.sin(a) * ribRiseIn]);
    }
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribArchPts, L.ribWidth, 0.014, { axis: 'z', bevelSegments: 1 }));
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.42, 0], [0.22, L.springY - L.baseH + 0.12], [0, L.springY - L.baseH + 0.12]],
        0.26, 0.014, { axis: 'z', bevelSegments: 1 }
    ));

    for (let i = 0; i < ribCount; i++) {
        const t = i / (ribCount - 1);
        const isPortal = (i === 0 || i === ribCount - 1);
        const tClamped = isPortal ? (i === 0 ? 0.028 : 0.972) : t;
        const pCenter = evalArc(tClamped, 0, L.springY);
        const yaw = evalYaw(tClamped);

        if (hasVaultRoof || isPortal || i % 2 === 0) {
            const rib = makeMesh(`sewer_arch_rib_${i + 1}`, ribGeo, isPortal ? matTrim : (hasVaultRoof ? matTrim : matIron));
            rib.position.set(pCenter[0], pCenter[1], pCenter[2]);
            rib.rotation.y = yaw;
            if (isPortal) markNamedPart(rib);
            animGroup.add(rib);
        }

        // Exterior stone buttress on outer curve wall
        const pButt = evalArc(tClamped, L.outerSpanHalf - 0.06, L.baseH - 0.01);
        const buttress = makeMesh(`sewer_buttress_${i + 1}`, buttressGeo, matTrim);
        buttress.position.set(pButt[0], pButt[1], pButt[2]);
        buttress.rotation.y = yaw + Math.PI;
        animGroup.add(buttress);
    }
    ribGeo.dispose();
    buttressGeo.dispose();

    // Portal Keystones at Entry (t=0) and Exit (t=1)
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.22, 0.24], [0.22, 0.24], [0.15, -0.22], [-0.15, -0.22]],
        0.34, 0.016, { axis: 'z', cornerRadius: 0.014 }
    ));
    for (const [kTag, kt] of [['entry', 0.032], ['exit', 0.968]]) {
        const kp = evalArc(kt, 0, L.crownOuterY + 0.02);
        const ks = markNamedPart(makeMesh(`portal_keystone_${kTag}`, keystoneGeo, matTrim));
        ks.position.set(kp[0], kp[1], kp[2]);
        ks.rotation.y = evalYaw(kt);
        animGroup.add(ks);
    }
    keystoneGeo.dispose();

    // 6. Heavy Cast-Iron Curved Utility Pipes + Flanges + Brass Sluice Valve
    const pipeY1 = L.walkwayY + 0.56;
    const pipeY2 = L.walkwayY + 0.82;
    const pipePath1 = makeArcPath(14, L.innerSpanHalf - 0.09, pipeY1);
    const pipePath2 = makeArcPath(14, L.innerSpanHalf - 0.09, pipeY2);
    animGroup.add(markNamedPart(makeMesh('sewer_conduit_pipe_low', makeTaperedTube(pipePath1, rPipe, 14, 8), matIron)));
    animGroup.add(markNamedPart(makeMesh('sewer_conduit_pipe_high', makeTaperedTube(pipePath2, rPipe * 0.78, 14, 8), matIron)));

    const flangeGeo = new THREE.CylinderGeometry(rPipe * 1.48, rPipe * 1.48, 0.06, 10);
    const bracketGeo = makeRoundedBox(0.18, 0.14, 0.09, 0.01, 1, 2.4);
    for (const [fi, ft] of [0.16, 0.5, 0.84].entries()) {
        const fp = evalArc(ft, L.innerSpanHalf - 0.09, pipeY1);
        const fy = evalYaw(ft);
        const fl = makeMesh(`pipe_flange_${fi + 1}`, flangeGeo, matBrass);
        fl.position.set(fp[0], fp[1], fp[2]);
        fl.rotation.set(Math.PI * 0.5, 0, -fy);
        animGroup.add(fl);

        const bp = evalArc(ft, L.innerSpanHalf - 0.03, (pipeY1 + pipeY2) * 0.5);
        const br = makeMesh(`pipe_bracket_${fi + 1}`, bracketGeo, matIron);
        br.position.set(bp[0], bp[1], bp[2]);
        br.rotation.y = fy;
        animGroup.add(br);
    }
    flangeGeo.dispose();
    bracketGeo.dispose();

    // Brass Sluice Handwheel Valve mounted on lower pipe at t = 0.34
    const vPos = evalArc(0.34, L.innerSpanHalf - 0.22, pipeY1);
    const vYaw = evalYaw(0.34);
    const valveStem = makeStrutBetween('valve_stem', evalArc(0.34, L.innerSpanHalf - 0.09, pipeY1), vPos, 0.024, matIron);
    animGroup.add(valveStem);
    const valveWheel = markNamedPart(makeMesh('sluice_valve_wheel', new THREE.TorusGeometry(rValve, 0.022, 6, 12), matBrass));
    valveWheel.position.set(vPos[0], vPos[1], vPos[2]);
    valveWheel.rotation.y = vYaw + Math.PI * 0.5;
    animGroup.add(valveWheel);

    // 7. Recessed Cast-Iron Overflow Sluice Grate on Outer Curve Wall (t = 0.65)
    const gratePos = evalArc(0.65, L.innerSpanHalf - 0.01, L.walkwayY + 0.36);
    const grateFrame = markNamedPart(makeMesh(
        'overflow_grate_alcove',
        makeRecessedPanel(0.56, 0.52, 0.14, 0.06, 0.10, 0.01, { upAxis: '+z' }),
        matIron
    ));
    grateFrame.position.set(gratePos[0], gratePos[1], gratePos[2]);
    grateFrame.rotation.y = evalYaw(0.65) - Math.PI * 0.5;
    animGroup.add(grateFrame);

    // 8. Industrial Handrails & Maintenance Ladder (controlled by hasSidewalkRail)
    if (hasSidewalkRail) {
        const railRadOffset = -(L.channelHalfW + 0.09);
        const railTopPath = makeArcPath(14, railRadOffset, L.walkwayY + 0.88);
        const railMidPath = makeArcPath(14, railRadOffset, L.walkwayY + 0.46);
        animGroup.add(markNamedPart(makeMesh('catwalk_rail_top', makeTaperedTube(railTopPath, rRail, 14, 6), matIron)));
        animGroup.add(makeMesh('catwalk_rail_mid', makeTaperedTube(railMidPath, rRail * 0.78, 14, 6), matIron));

        const stanchionGeo = new THREE.CylinderGeometry(rRail * 0.9, rRail * 1.1, 0.92, 6);
        for (let si = 0; si < 5; si++) {
            const st = 0.08 + (si / 4) * 0.84;
            const sp = evalArc(st, railRadOffset, L.walkwayY + 0.44);
            const post = makeMesh(`catwalk_stanchion_${si + 1}`, stanchionGeo, matIron);
            post.position.set(sp[0], sp[1], sp[2]);
            animGroup.add(post);
        }
        stanchionGeo.dispose();

        // Steel maintenance ladder anchored to inner curve wall at t = 0.5
        const ladYaw = evalYaw(0.5);
        for (const [li, dt] of [-0.04, 0.04].entries()) {
            const pBot = evalArc(0.5 + dt, -(L.innerSpanHalf - 0.10), L.walkwayY - 0.02);
            const pTop = evalArc(0.5 + dt, -(L.innerSpanHalf - 0.10), L.springY + 0.08);
            animGroup.add(makeStrutBetween(`ladder_rail_${li + 1}`, pBot, pTop, 0.022, matIron));
        }
        for (let ri = 0; ri < 4; ri++) {
            const ry = L.walkwayY + 0.22 + ri * 0.22;
            const pA = evalArc(0.46, -(L.innerSpanHalf - 0.10), ry);
            const pB = evalArc(0.54, -(L.innerSpanHalf - 0.10), ry);
            animGroup.add(makeStrutBetween(`ladder_rung_${ri + 1}`, pA, pB, 0.016, matBrass));
        }
        const ladAnchor = evalArc(0.5, -(L.innerSpanHalf - 0.02), L.springY - 0.04);
        const ladBracket = makeMesh('ladder_top_bracket', makeRoundedBox(0.14, 0.08, 0.42, 0.01, 1, 2.4), matIron);
        ladBracket.position.set(ladAnchor[0], ladAnchor[1], ladAnchor[2]);
        ladBracket.rotation.y = ladYaw;
        animGroup.add(ladBracket);
    }

    // 9. Caged Industrial Bulkhead Wall Lamps (localized emissive accents along inner curve)
    const lampBaseGeo = new THREE.CylinderGeometry(rLamp * 1.35, rLamp * 1.45, 0.08, 10);
    const lampBulbGeo = new THREE.SphereGeometry(rLamp, 10, 8);
    const lampCageGeo = new THREE.TorusGeometry(rLamp * 1.18, 0.012, 6, 12);
    for (const [li, lt] of [0.22, 0.5, 0.78].entries()) {
        const lBasePos = evalArc(lt, -(L.innerSpanHalf - 0.03), L.springY - 0.16);
        const lBulbPos = evalArc(lt, -(L.innerSpanHalf - 0.10), L.springY - 0.16);
        const lYaw = evalYaw(lt);

        const lBase = makeMesh(`bulkhead_base_${li + 1}`, lampBaseGeo, matBrass);
        lBase.position.set(lBasePos[0], lBasePos[1], lBasePos[2]);
        lBase.rotation.set(0, lYaw, Math.PI * 0.5);
        animGroup.add(lBase);

        const lBulb = markNamedPart(makeMesh(`bulkhead_lamp_${li + 1}`, lampBulbGeo, matLamp, false));
        lBulb.position.set(lBulbPos[0], lBulbPos[1], lBulbPos[2]);
        animGroup.add(lBulb);

        const lCage = makeMesh(`bulkhead_cage_${li + 1}`, lampCageGeo, matIron);
        lCage.position.set(lBulbPos[0], lBulbPos[1], lBulbPos[2]);
        lCage.rotation.y = lYaw + Math.PI * 0.5;
        animGroup.add(lCage);
    }
    lampBaseGeo.dispose();
    lampBulbGeo.dispose();
    lampCageGeo.dispose();

    // 10. Stenciled Sector Identification Sign Plates on Entry & Exit Portal Cheeks
    const signPlateEntry = markNamedPart(makeMesh('sewer_sign_plate_entry', makeRoundedBox(0.56, 0.28, 0.04, 0.008, 1, 2.5), matIron));
    signPlateEntry.position.set(-L.innerSpanHalf - 0.22, L.walkwayY + 0.62, -L.halfSnap + 0.06);
    animGroup.add(signPlateEntry);
    mountSurfaceDecal('sewer_sign_decal_entry', signPlateEntry, matSectorDecal, [0.50, 0.24], {
        face: '-z', surfaceOffset: 0.0045
    });

    const signPlateExit = markNamedPart(makeMesh('sewer_sign_plate_exit', makeRoundedBox(0.04, 0.28, 0.56, 0.008, 1, 2.5), matIron));
    signPlateExit.position.set(L.halfSnap - 0.06, L.walkwayY + 0.62, L.innerSpanHalf + 0.22);
    animGroup.add(signPlateExit);
    mountSurfaceDecal('sewer_sign_decal_exit', signPlateExit, matSectorDecal, [0.50, 0.24], {
        face: '+x', surfaceOffset: 0.0045
    });

    // 11. Modular 6m Curve-Tangent Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.walkwayY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port', 'pipe_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.walkwayY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port', 'pipe_port'] });
    const midWallPt = evalArc(0.5, -(L.innerSpanHalf - 0.04), L.walkwayY + 0.62);
    addSocket('wall_mount', animGroup, midWallPt, [0, Math.PI * 0.75, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(foundationSlab, { name: 'col_sewer_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_sewer_outer_wall', type: 'box', parentNode: animGroup,
        center: [-1.15, L.springY * 0.5, 1.15], rot: [0, Math.PI * 0.25, 0],
        halfExtents: [2.2, L.springY * 0.5, 0.45], layer: 'architecture'
    });
    if (hasVaultRoof) {
        addCollider({
            name: 'col_sewer_vault_crown', type: 'box', parentNode: animGroup,
            center: [0.4, L.springY + (L.crownOuterY - L.springY) * 0.5, -0.4], rot: [0, Math.PI * 0.25, 0],
            halfExtents: [2.3, (L.crownOuterY - L.springY) * 0.5, 1.65], layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}