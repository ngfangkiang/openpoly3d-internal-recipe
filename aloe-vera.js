// Asset: aloe_vera | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: 3-whorl lofted succulent rosette, marginal teeth, optional blooming raceme & pups, terracotta pot or desert mound.

export const meta = {
    id: 'aloe_vera',
    name: 'Aloe Vera Succulent',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_prop', 'decorative_plant', 'night_glow'],
    sceneTags: ['aloe_vera', 'succulent', 'plant', 'botanical', 'terracotta', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_terracotta', options: ['jade_terracotta', 'frost_ceramic', 'desert_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasFlowerAndPups: { type: 'boolean', group: 'structure', default: true },
        potStyle: { type: 'select', group: 'structure', default: 'terracotta_pot', options: ['terracotta_pot', 'stone_mound'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Blooming Aloe', values: { colorway: 'jade_terracotta', accentColor: '', leafSpread: 1.0, hasFlowerAndPups: true, potStyle: 'terracotta_pot', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Ceramic Succulent', values: { colorway: 'frost_ceramic', accentColor: '', leafSpread: 0.8, hasFlowerAndPups: false, potStyle: 'terracotta_pot', nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Lush Botanical Hero', values: { colorway: 'jade_terracotta', accentColor: '', leafSpread: 1.25, hasFlowerAndPups: true, potStyle: 'terracotta_pot', nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Moonlit Nectar Glow', values: { colorway: 'frost_ceramic', accentColor: '#FF9E2C', leafSpread: 1.05, hasFlowerAndPups: true, potStyle: 'terracotta_pot', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Desert Mound', values: { colorway: 'desert_sandstone', accentColor: '#FF6B4A', leafSpread: 1.15, hasFlowerAndPups: false, potStyle: 'stone_mound', nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['prickly_pear_cactus', 'terracotta_herb_planter', 'desert_agave_cluster', 'sunlit_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_terracotta', 'frost_ceramic', 'desert_sandstone'], 'jade_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafSpread = clamp(options.leafSpread, 0.75, 1.3, 1.0);
    const hasFlowerAndPups = options.hasFlowerAndPups !== undefined ? Boolean(options.hasFlowerAndPups) : true;
    const potStyle = pick(options.potStyle, ['terracotta_pot', 'stone_mound'], 'terracotta_pot');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, leafSpread, hasFlowerAndPups, potStyle, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        jade_terracotta: {
            leafOuter: '#469658', leafInner: '#6BB86A', spine: '#DCE8B8',
            pot: '#C26A48', potTrim: '#9F4E32', soil: '#563F2E', pebble: '#9C968B',
            blossom: '#F26E3E', glow: '#FFE07D', potRough: 0.76
        },
        frost_ceramic: {
            leafOuter: '#509D82', leafInner: '#7BC4A2', spine: '#E6F2DC',
            pot: '#E8ECEF', potTrim: '#4E7D8C', soil: '#4E3B2D', pebble: '#B2B8BE',
            blossom: '#FF7B54', glow: '#7CE8FF', potRough: 0.36
        },
        desert_sandstone: {
            leafOuter: '#589452', leafInner: '#7CB368', spine: '#E8DFBA',
            pot: '#C8A276', potTrim: '#9E744B', soil: '#7D5C3E', pebble: '#B89B78',
            blossom: '#EE623B', glow: '#FFB84D', potRough: 0.84
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_terracotta;
    const blossomHex = resolveHex(accentColor, pal.blossom);
    const glowHex = resolveHex(accentColor, pal.glow);

    const isPot = potStyle === 'terracotta_pot';
    const L = strictLayout({
        S,
        leafSpread,
        saucerH: 0.042 * S,
        rSaucerBot: 0.165 * S,
        rSaucerTop: 0.195 * S,
        potH: 0.255 * S,
        rPotBot: 0.142 * S,
        rPotTop: 0.212 * S,
        rPotRim: 0.228 * S,
        moundH: 0.115 * S,
        rMound: 0.305 * S,
        soilTopY: isPot ? 0.268 * S : 0.105 * S,
        rSoil: isPot ? 0.196 * S : 0.265 * S,
        baseOuterR: isPot ? 0.228 * S : 0.315 * S,
        outerLeafLen: 0.39 * S,
        midLeafLen: 0.31 * S,
        innerLeafLen: 0.22 * S,
        stalkH: 0.50 * S,
        rStalkBase: 0.016 * S,
        rStalkTip: 0.008 * S,
        rBlossom: 0.019 * S,
        rDew: 0.010 * S
    });

    const matLeafOuter = makeMat('mat_aloe_leaf_outer', 'organic_skin', {
        color: pal.leafOuter, roughness: 0.44, metalness: 0.02,
        microKind: 'hide_wrinkle', normalScale: 0.32, aoBottom: 0.56, aoTop: 1.04
    });
    const matLeafInner = makeMat('mat_aloe_leaf_inner', 'organic_skin', {
        color: pal.leafInner, roughness: 0.40, metalness: 0.02,
        microKind: 'hide_wrinkle', normalScale: 0.25, aoBottom: 0.62, aoTop: 1.06
    });
    const matSpine = makeMat('mat_aloe_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.50, metalness: 0.02
    });
    const matPot = makeMat('mat_aloe_pot', 'stone_mineral', {
        color: pal.pot, roughness: pal.potRough, metalness: 0.02,
        microKind: 'stone', normalScale: 0.35
    });
    const matPotTrim = makeMat('mat_aloe_pot_trim', 'secondary_trim', {
        color: pal.potTrim, roughness: 0.34, metalness: 0.06
    });
    const matSoil = makeMat('mat_aloe_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', normalScale: 0.65
    });
    const matPebble = makeMat('mat_aloe_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', normalScale: 0.42
    });
    const matWood = makeMat('mat_aloe_wood', 'wood_natural', {
        color: '#A27347', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matStalk = makeMat('mat_aloe_stalk', 'organic_skin', {
        color: '#5B8D4A', roughness: 0.54, metalness: 0.02
    });
    const matBlossom = makeMat('mat_aloe_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.38, metalness: 0.04
    });
    const matDewGlow = makeMat('mat_aloe_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_terracotta;
        const bHex = rHex(applied.accentColor, p.blossom);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aloe_leaf_outer) matByName.mat_aloe_leaf_outer.color.set(p.leafOuter);
        if (matByName.mat_aloe_leaf_inner) matByName.mat_aloe_leaf_inner.color.set(p.leafInner);
        if (matByName.mat_aloe_spine) matByName.mat_aloe_spine.color.set(p.spine);
        if (matByName.mat_aloe_pot) {
            matByName.mat_aloe_pot.color.set(p.pot);
            setBasePbr(matByName.mat_aloe_pot, { roughness: p.potRough });
        }
        if (matByName.mat_aloe_pot_trim) matByName.mat_aloe_pot_trim.color.set(p.potTrim);
        if (matByName.mat_aloe_soil) matByName.mat_aloe_soil.color.set(p.soil);
        if (matByName.mat_aloe_pebble) matByName.mat_aloe_pebble.color.set(p.pebble);
        if (matByName.mat_aloe_blossom) matByName.mat_aloe_blossom.color.set(bHex);
        if (matByName.mat_aloe_dew_glow) {
            matByName.mat_aloe_dew_glow.color.set(gHex);
            setDayEmissive(matByName.mat_aloe_dew_glow, gHex, 0.14);
            setNightEmissive(matByName.mat_aloe_dew_glow, gHex, 1.35);
        }
    });

    const baseGroup = makeGroup('aloe_base_group');
    const foliageGroup = makeGroup('aloe_foliage_group');
    animGroup.add(baseGroup, foliageGroup);

    const latheSeg = lodSeg(24, 14);

    if (isPot) {
        const saucerGeo = makeLatheProfile([
            [0, 0],
            [L.rSaucerBot, 0],
            [L.rSaucerTop, L.saucerH * 0.72],
            [L.rSaucerTop * 0.98, L.saucerH],
            [L.rSaucerTop * 0.88, L.saucerH],
            [L.rSaucerBot * 0.92, L.saucerH * 0.36],
            [0, L.saucerH * 0.36]
        ], latheSeg);
        const saucer = markNamedPart(makeMesh('aloe_pot_saucer', saucerGeo, matPotTrim));
        baseGroup.add(saucer);

        const potBaseY = L.saucerH * 0.28;
        const potGeo = makeLatheProfile([
            [0, potBaseY],
            [L.rPotBot, potBaseY],
            [L.rPotBot * 1.03, potBaseY + L.potH * 0.08],
            [L.rPotTop * 0.96, potBaseY + L.potH * 0.78],
            [L.rPotRim, potBaseY + L.potH * 0.82],
            [L.rPotRim, potBaseY + L.potH * 0.96],
            [L.rPotTop * 0.98, potBaseY + L.potH],
            [L.rPotTop * 0.87, potBaseY + L.potH],
            [L.rPotTop * 0.84, potBaseY + L.potH * 0.84],
            [0, potBaseY + L.potH * 0.84]
        ], latheSeg);
        const potMesh = markNamedPart(makeMesh('aloe_terracotta_pot', potGeo, matPot));
        baseGroup.add(potMesh);

        const bandY0 = potBaseY + L.potH * 0.68;
        const bandY1 = potBaseY + L.potH * 0.76;
        const bandR = L.rPotTop * 0.955;
        const trimBandGeo = makeLatheProfile([
            [0, bandY0],
            [bandR, bandY0],
            [bandR + 0.009 * S, (bandY0 + bandY1) * 0.5],
            [bandR, bandY1],
            [0, bandY1]
        ], latheSeg);
        const trimBand = makeMesh('aloe_pot_trim_band', trimBandGeo, matPotTrim);
        baseGroup.add(trimBand);

        const badgeMat = makeCanvasDecal('mat_aloe_pot_badge', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.potTrim;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#F5E7CE';
            ctx2d.lineWidth = w * 0.04;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6F2DC';
            for (const ang of [-0.45, 0, 0.45]) {
                ctx2d.save();
                ctx2d.translate(w * 0.5, h * 0.68);
                ctx2d.rotate(ang);
                ctx2d.beginPath();
                ctx2d.moveTo(0, 0);
                ctx2d.quadraticCurveTo(-w * 0.09, -h * 0.22, 0, -h * 0.40);
                ctx2d.quadraticCurveTo(w * 0.09, -h * 0.22, 0, 0);
                ctx2d.fill();
                ctx2d.restore();
            }
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.08 });
        mountSurfaceDecal('aloe_pot_emblem', potMesh, badgeMat, [0.095 * S, 0.095 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, -0.025 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: baseGroup
        });

        const soilGeo = makeSmoothBlob(L.rSoil, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.06, freq: 2.2, scaleX: 1.0, scaleY: 0.26, scaleZ: 1.0 });
        const soilMesh = markNamedPart(makeMesh('aloe_pot_soil', soilGeo, matSoil));
        soilMesh.position.set(0, L.soilTopY - 0.018 * S, 0);
        baseGroup.add(soilMesh);

        const stakeGroup = makeGroup('aloe_plant_marker');
        const stakeStick = makeMesh('aloe_marker_stick', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.009 * S, 0.003 * S, 1, 2.5)), matWood);
        stakeStick.position.set(0, 0.05 * S, 0);
        const stakeBoard = makeMesh('aloe_marker_board', bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.4)), matWood);
        stakeBoard.position.set(0, 0.125 * S, 0);
        stakeGroup.add(stakeStick, stakeBoard);
        stakeGroup.position.set(-0.118 * S, L.soilTopY - 0.02 * S, 0.072 * S);
        stakeGroup.rotation.set(-0.14, -0.48, 0.12);
        baseGroup.add(stakeGroup);

        const labelMat = makeCanvasDecal('mat_aloe_marker_text', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7EFE1';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#3B6E43';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ALOE', w * 0.5, h * 0.52, w * 0.82);
        }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02, transparent: false });
        mountSurfaceDecal('aloe_marker_label', stakeBoard, labelMat, [0.082 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.003 * S, parent: stakeGroup
        });
    } else {
        const moundGeo = makeLatheProfile([
            [0, 0],
            [L.rMound, 0],
            [L.rMound * 0.96, L.moundH * 0.35],
            [L.rMound * 0.74, L.moundH * 0.78],
            [L.rMound * 0.36, L.moundH * 0.96],
            [0, L.moundH]
        ], latheSeg);
        const moundMesh = markNamedPart(makeMesh('aloe_desert_mound', moundGeo, matSoil));
        baseGroup.add(moundMesh);

        const rockSpecs = [
            { x: 0.195 * S, z: 0.135 * S, r: 0.068 * S, sx: 1.25, sy: 0.76, sz: 1.05, ry: 0.5 },
            { x: -0.205 * S, z: 0.115 * S, r: 0.074 * S, sx: 1.15, sy: 0.82, sz: 1.2, ry: 2.1 },
            { x: 0.045 * S, z: -0.215 * S, r: 0.082 * S, sx: 1.35, sy: 0.72, sz: 1.0, ry: 1.2 },
            { x: -0.145 * S, z: -0.175 * S, r: 0.056 * S, sx: 1.1, sy: 0.70, sz: 1.15, ry: 3.4 }
        ];
        for (const [ri, rk] of rockSpecs.entries()) {
            const rawRock = makeSmoothBlob(rk.r, { wSeg: 9, hSeg: 7, amp: 0.18, freq: 2.0, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: 41 + ri * 17 });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
            const rock = makeMesh(`aloe_desert_rock_${ri + 1}`, rockGeo, matPot);
            rock.position.set(rk.x, rk.r * rk.sy * 0.72, rk.z);
            rock.rotation.y = rk.ry;
            baseGroup.add(rock);
        }
    }

    const pebbleCoords = [
        [0.115 * S, 0.095 * S, 0.024 * S],
        [-0.082 * S, 0.128 * S, 0.021 * S],
        [0.132 * S, -0.068 * S, 0.026 * S],
        [-0.126 * S, -0.072 * S, 0.022 * S],
        [0.018 * S, -0.135 * S, 0.019 * S]
    ];
    for (const [pi, [px, pz, pr]] of pebbleCoords.entries()) {
        const pebGeo = makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 103 + pi * 11 });
        const peb = makeMesh(`aloe_pebble_${pi + 1}`, pebGeo, matPebble);
        peb.position.set(px, L.soilTopY - pr * 0.18, pz);
        peb.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        baseGroup.add(peb);
    }

    // Central rosette heart (eliminates top-down center gaps)
    const coreGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.05 });
    const coreMesh = markNamedPart(makeMesh('aloe_rosette_core', coreGeo, matLeafOuter));
    coreMesh.position.set(0, L.soilTopY + 0.015 * S, 0);
    foliageGroup.add(coreMesh);

    // Fleshy D-section succulent leaf cross-section: flat/slightly concave top (+Y), plump convex belly (-Y)
    const leafProfile = [
        [1.0, 0.08],
        [0.62, -0.14],
        [0.0, -0.22],
        [-0.62, -0.14],
        [-1.0, 0.08],
        [-0.78, 0.52],
        [-0.36, 0.92],
        [0.0, 1.0],
        [0.36, 0.92],
        [0.78, 0.52]
    ];

    const toothGeo = makeLatheProfile([
        [0, 0],
        [0.0055 * S, 0.001 * S],
        [0.0042 * S, 0.005 * S],
        [0, 0.013 * S]
    ], 5);

    const buildSucculentLeaf = (name, mat, cfg) => {
        const { len, baseW, baseT, flareRad, archAmt, azRad, rStart, yStart, addTeeth, addDew } = cfg;
        const pts = [];
        const stations = [];
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const bend = flareRad + archAmt * u * u;
            const rDist = rStart + len * u * Math.sin(bend);
            const yPos = yStart + len * u * Math.cos(bend) - archAmt * 0.14 * len * u * u * u;
            pts.push([0, yPos, rDist]);
            const wScale = baseW * (1.0 - 0.88 * Math.pow(u, 1.38)) * (1.0 + 0.14 * Math.sin(u * Math.PI));
            const tScale = baseT * (1.0 - 0.90 * Math.pow(u, 1.25));
            stations.push({ t: u, profile: leafProfile, scaleX: Math.max(0.0025 * S, wScale), scaleY: Math.max(0.002 * S, tScale) });
        }
        const leafGeo = makeLoftSurface(pts, stations, {
            tubularSeg: lodSeg(10, 6), radialSeg: 10,
            normalHint: [1, 0, 0], binormalHint: [0, -1, 0], smoothCapNormals: true
        });
        const leafGrp = makeGroup(`${name}_grp`);
        leafGrp.rotation.y = azRad;
        const mesh = makeMesh(name, leafGeo, mat);
        leafGrp.add(mesh);

        if (addTeeth) {
            for (const u of [0.34, 0.62]) {
                const bend = flareRad + archAmt * u * u;
                const rDist = rStart + len * u * Math.sin(bend);
                const yPos = yStart + len * u * Math.cos(bend) - archAmt * 0.14 * len * u * u * u;
                const wHalf = baseW * (1.0 - 0.88 * Math.pow(u, 1.38)) * (1.0 + 0.14 * Math.sin(u * Math.PI));
                for (const sgn of [-1, 1]) {
                    const tooth = makeMesh(`${name}_tooth_${u > 0.5 ? 'hi' : 'lo'}_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matSpine, false);
                    tooth.position.set(sgn * (wHalf * 0.92), yPos, rDist);
                    tooth.rotation.z = -sgn * 1.18;
                    tooth.rotation.x = 0.25;
                    leafGrp.add(tooth);
                }
            }
        }

        if (addDew) {
            const uDew = 0.52;
            const bend = flareRad + archAmt * uDew * uDew;
            const rDist = rStart + len * uDew * Math.sin(bend);
            const yPos = yStart + len * uDew * Math.cos(bend) - archAmt * 0.14 * len * uDew * uDew * uDew;
            const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.15 });
            const dew = makeMesh(`${name}_dew`, dewGeo, matDewGlow, false);
            dew.position.set(0.008 * S, yPos + 0.006 * S, rDist);
            leafGrp.add(dew);
        }

        foliageGroup.add(leafGrp);
        return mesh;
    };

    // Whorl 1: 6 large outer fleshy leaves
    const outerCount = 6;
    for (let i = 0; i < outerCount; i++) {
        const az = (i / outerCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const leaf = buildSucculentLeaf(`aloe_leaf_outer_${i + 1}`, matLeafOuter, {
            len: L.outerLeafLen * (0.94 + rand() * 0.14),
            baseW: 0.056 * S,
            baseT: 0.026 * S,
            flareRad: 0.52 * L.leafSpread,
            archAmt: 0.54 * L.leafSpread,
            azRad: az,
            rStart: 0.026 * S,
            yStart: L.soilTopY - 0.016 * S,
            addTeeth: true,
            addDew: i % 2 === 0
        });
        if (i === 0) markNamedPart(leaf);
    }

    // Whorl 2: 5 medium rising leaves
    const midCount = 5;
    for (let i = 0; i < midCount; i++) {
        const az = (i / midCount) * Math.PI * 2 + 0.55 + (rand() - 0.5) * 0.12;
        const leaf = buildSucculentLeaf(`aloe_leaf_mid_${i + 1}`, matLeafOuter, {
            len: L.midLeafLen * (0.95 + rand() * 0.12),
            baseW: 0.046 * S,
            baseT: 0.022 * S,
            flareRad: 0.30 * L.leafSpread,
            archAmt: 0.38 * L.leafSpread,
            azRad: az,
            rStart: 0.016 * S,
            yStart: L.soilTopY - 0.010 * S,
            addTeeth: true,
            addDew: false
        });
        if (i === 0) markNamedPart(leaf);
    }

    // Whorl 3: 4 young upright inner leaves
    const innerCount = 4;
    for (let i = 0; i < innerCount; i++) {
        const az = (i / innerCount) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.12;
        const leaf = buildSucculentLeaf(`aloe_leaf_inner_${i + 1}`, matLeafInner, {
            len: L.innerLeafLen * (0.92 + rand() * 0.16),
            baseW: 0.034 * S,
            baseT: 0.018 * S,
            flareRad: 0.13 * L.leafSpread,
            archAmt: 0.20 * L.leafSpread,
            azRad: az,
            rStart: 0.007 * S,
            yStart: L.soilTopY - 0.004 * S,
            addTeeth: false,
            addDew: i === 0
        });
        if (i === 0) markNamedPart(leaf);
    }

    if (hasFlowerAndPups) {
        // Asymmetric blooming aloe raceme stalk
        const stalkPts = [
            [0.018 * S, L.soilTopY - 0.01 * S, -0.015 * S],
            [0.036 * S, L.soilTopY + L.stalkH * 0.32, -0.005 * S],
            [0.058 * S, L.soilTopY + L.stalkH * 0.66, 0.015 * S],
            [0.072 * S, L.soilTopY + L.stalkH * 0.90, 0.032 * S],
            [0.078 * S, L.soilTopY + L.stalkH, 0.042 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [L.rStalkBase, L.rStalkBase * 0.85, L.rStalkBase * 0.72, L.rStalkTip * 1.1, L.rStalkTip], lodSeg(14, 10), 8);
        const stalkMesh = markNamedPart(makeMesh('aloe_flower_stalk', stalkGeo, matStalk));
        foliageGroup.add(stalkMesh);

        const blossomGeo = makeLatheProfile([
            [0, 0],
            [L.rBlossom * 0.55, 0.008 * S],
            [L.rBlossom, 0.024 * S],
            [L.rBlossom * 0.88, 0.046 * S],
            [L.rBlossom * 0.42, 0.056 * S],
            [0, 0.058 * S]
        ], 8);
        const nectarGeo = makeSmoothBlob(0.0075 * S, { wSeg: 6, hSeg: 5, amp: 0.04 });

        const blossomCount = 8;
        for (let bi = 0; bi < blossomCount; bi++) {
            const frac = bi / (blossomCount - 1);
            const yB = L.soilTopY + L.stalkH * (0.68 + frac * 0.30);
            const xB = (0.058 + frac * 0.020) * S;
            const zB = (0.015 + frac * 0.027) * S;
            const ang = bi * 2.399;
            const bGrp = makeGroup(`aloe_blossom_${bi + 1}_grp`);
            bGrp.position.set(xB, yB, zB);
            bGrp.rotation.y = ang;
            const bScale = 1.05 - frac * 0.34;
            const bMesh = makeMesh(`aloe_blossom_${bi + 1}`, blossomGeo, matBlossom);
            bMesh.scale.set(bScale, bScale, bScale);
            bMesh.rotation.x = 2.28 - frac * 0.55;
            bMesh.position.set(0, 0, 0.006 * S);
            bGrp.add(bMesh);
            if (bi % 2 === 0) {
                const nec = makeMesh(`aloe_blossom_tip_${bi + 1}`, nectarGeo, matDewGlow, false);
                nec.position.set(0, -0.028 * S * bScale, 0.042 * S * bScale);
                bGrp.add(nec);
            }
            foliageGroup.add(bGrp);
        }
        blossomGeo.dispose();
        nectarGeo.dispose();

        // Two miniature asymmetric baby aloe pups seated inside soil bounds
        const pupConfigs = [
            { tag: 'front_l', x: 0.098 * S, z: 0.088 * S, sc: 0.38 },
            { tag: 'back_r', x: -0.092 * S, z: -0.086 * S, sc: 0.32 }
        ];
        for (const pc of pupConfigs) {
            const pupGrp = makeGroup(`aloe_pup_${pc.tag}`);
            pupGrp.position.set(pc.x, L.soilTopY - 0.008 * S, pc.z);
            for (let k = 0; k < 4; k++) {
                const az = (k / 4) * Math.PI * 2 + 0.4;
                const pLen = 0.24 * S * pc.sc;
                const pPts = [
                    [0, 0, 0.004 * S],
                    [0, pLen * 0.52, pLen * 0.32],
                    [0, pLen * 0.92, pLen * 0.64]
                ];
                const pStations = [
                    { t: 0, profile: leafProfile, scaleX: 0.032 * S * pc.sc, scaleY: 0.016 * S * pc.sc },
                    { t: 0.5, profile: leafProfile, scaleX: 0.024 * S * pc.sc, scaleY: 0.012 * S * pc.sc },
                    { t: 1.0, profile: leafProfile, scaleX: 0.003 * S, scaleY: 0.002 * S }
                ];
                const pGeo = makeLoftSurface(pPts, pStations, {
                    tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, -1, 0], smoothCapNormals: true
                });
                const pLeaf = makeMesh(`aloe_pup_${pc.tag}_leaf_${k + 1}`, pGeo, matLeafInner);
                pLeaf.rotation.y = az;
                pupGrp.add(pLeaf);
            }
            foliageGroup.add(pupGrp);
        }
    }

    toothGeo.dispose();

    addSocket('front_entry', animGroup, [0, 0, L.baseOuterR + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.soilTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(baseGroup, { name: 'col_aloe_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(foliageGroup, { name: 'col_aloe_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}