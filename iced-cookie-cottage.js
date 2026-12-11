// Asset: iced_cookie_cottage | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi gingerbread & royal-icing fairytale cottage on a frosted sugar plinth
// Rig: static_diorama | Sockets: front_entry, roof_mount, vfx_exhaust (conditional)

export const meta = {
    id: 'iced_cookie_cottage',
    name: 'Iced Cookie Cottage',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cottage', 'cookie', 'gingerbread', 'candy', 'fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanilla_gingerbread', options: ['vanilla_gingerbread', 'strawberry_frosting', 'mint_chocolate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'scalloped_icing', options: ['scalloped_icing', 'wafer_shingle'] },
        hasCandyChimneyAndGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanilla Gingerbread',
            values: { colorway: 'vanilla_gingerbread', accentColor: '', footprintWidth: 4.2, roofStyle: 'scalloped_icing', hasCandyChimneyAndGarden: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tiny Wafer Hut',
            values: { colorway: 'vanilla_gingerbread', accentColor: '', footprintWidth: 3.6, roofStyle: 'wafer_shingle', hasCandyChimneyAndGarden: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Berry Manor',
            values: { colorway: 'strawberry_frosting', accentColor: '', footprintWidth: 4.8, roofStyle: 'scalloped_icing', hasCandyChimneyAndGarden: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Warm Sugar Glow',
            values: { colorway: 'mint_chocolate', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'wafer_shingle', hasCandyChimneyAndGarden: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Frosted Bakery',
            values: { colorway: 'strawberry_frosting', accentColor: '#FF3B6B', footprintWidth: 4.5, roofStyle: 'scalloped_icing', hasCandyChimneyAndGarden: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['candy_cane_lamppost', 'frosted_gumdrop_tree', 'peppermint_garden_gate', 'marshmallow_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanilla_gingerbread', 'strawberry_frosting', 'mint_chocolate'], 'vanilla_gingerbread');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['scalloped_icing', 'wafer_shingle'], 'scalloped_icing');
    const hasCandyChimneyAndGarden = options.hasCandyChimneyAndGarden !== undefined ? Boolean(options.hasCandyChimneyAndGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCandyChimneyAndGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanilla_gingerbread: {
            cookie: '#B87442', cookieDark: '#7C4825', icing: '#FFF7EC',
            roof: '#F7D7DF', plinth: '#EFE6DA', candyA: '#E2445B',
            candyB: '#48B89F', caramel: '#D49A45', glow: '#FF9E2C'
        },
        strawberry_frosting: {
            cookie: '#C88556', cookieDark: '#874D2E', icing: '#FFF3F6',
            roof: '#E86E92', plinth: '#F4E4EA', candyA: '#D93458',
            candyB: '#F5C451', caramel: '#D8A24A', glow: '#FFB84D'
        },
        mint_chocolate: {
            cookie: '#7B4E38', cookieDark: '#4D2F21', icing: '#F2FCF9',
            roof: '#67C6AE', plinth: '#E3F2EE', candyA: '#FF5E7E',
            candyB: '#53B7E8', caramel: '#CCA052', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanilla_gingerbread;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.1) * S,
        plinthH: 0.24 * S,
        plinthD: 4.65 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.35 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.25 * S,
        pitchH: 1.88 * S,
        roofThick: 0.19 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.11) * S,
        doorX: -0.38 * S
    });

    const matCookie = makeMat('mat_cookie_wall', 'primary_surface', {
        color: pal.cookie, roughness: 0.84, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matCookieDark = makeMat('mat_cookie_wafer', 'wood_natural', {
        color: pal.cookieDark, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matIcing = makeMat('mat_royal_icing', 'secondary_trim', {
        color: pal.icing, roughness: 0.42, metalness: 0.02, clearcoat: 0.20, clearcoatRoughness: 0.36, surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matRoof = makeMat('mat_roof_glaze', 'primary_surface', {
        color: pal.roof, roughness: 0.36, metalness: 0.04, clearcoat: 0.28, clearcoatRoughness: 0.28, microKind: 'roof_tiles', aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_sugar_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matCandyA = makeMat('mat_candy_primary', 'cloth_accent', {
        color: pal.candyA, roughness: 0.16, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.14, surfaceFinish: 'glossy'
    });
    const matCandyB = makeMat('mat_candy_secondary', 'cloth_accent', {
        color: pal.candyB, roughness: 0.18, metalness: 0.06, clearcoat: 0.48, clearcoatRoughness: 0.18, surfaceFinish: 'glossy'
    });
    const matCaramel = makeMat('mat_caramel_brass', 'metal_hardware', {
        color: pal.caramel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_sugar_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const wreathDecalMat = makeCanvasDecal('mat_cookie_wreath_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx2d.fillStyle = pal.cookieDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.icing;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            const bx = cx + Math.cos(a) * rOuter * 0.62;
            const by = cy + Math.sin(a) * rOuter * 0.62;
            ctx2d.fillStyle = i % 2 === 0 ? pal.candyA : pal.candyB;
            ctx2d.beginPath();
            ctx2d.arc(bx, by, w * 0.055, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.icing;
        ctx2d.font = `bold ${Math.round(w * 0.20)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('★', cx, cy + w * 0.02, w * 0.45);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.06 });

    const peppermintDecalMat = makeCanvasDecal('mat_peppermint_sign_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx2d.fillStyle = '#FFF9F2';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        for (let k = 0; k < 6; k++) {
            const a0 = (k / 6) * Math.PI * 2;
            ctx2d.fillStyle = k % 2 === 0 ? pal.candyA : pal.candyB;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, rMax * 0.88, a0, a0 + Math.PI / 6);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.caramel;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanilla_gingerbread;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cookie_wall) matByName.mat_cookie_wall.color.set(p.cookie);
        if (matByName.mat_cookie_wafer) matByName.mat_cookie_wafer.color.set(p.cookieDark);
        if (matByName.mat_royal_icing) matByName.mat_royal_icing.color.set(p.icing);
        if (matByName.mat_roof_glaze) matByName.mat_roof_glaze.color.set(p.roof);
        if (matByName.mat_sugar_plinth) matByName.mat_sugar_plinth.color.set(p.plinth);
        if (matByName.mat_candy_primary) matByName.mat_candy_primary.color.set(p.candyA);
        if (matByName.mat_candy_secondary) matByName.mat_candy_secondary.color.set(p.candyB);
        if (matByName.mat_caramel_brass) matByName.mat_caramel_brass.color.set(p.caramel);
        if (matByName.mat_sugar_window_glow) {
            matByName.mat_sugar_window_glow.color.set(g);
            setDayEmissive(matByName.mat_sugar_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_sugar_window_glow, g, 1.45);
        }
    });

    // --- 1. Plinth & Stepped Biscuit Crust ---
    const plinthCrust = makeMesh('plinth_biscuit_crust', makeRoundedBox(L.plinthW + 0.14 * S, 0.10 * S, L.plinthD + 0.14 * S, 0.045 * S, 2, 2.45), matCookieDark);
    plinthCrust.position.set(0, 0.05 * S, 0);
    animGroup.add(plinthCrust);

    const plinth = markNamedPart(makeMesh('cookie_sugar_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.04 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = 0.04 * S + L.plinthH;

    // Clamped wafer stepping stones leading to front door
    const stepGeo = makeRoundedBox(0.76 * S, 0.07 * S, 0.38 * S, 0.025 * S, 2, 2.5);
    const maxStepZ = L.plinthD * 0.5 - 0.28 * S;
    for (const [si, sz, sxOff] of [[1, Math.min(L.wallD * 0.5 + 0.22 * S, maxStepZ - 0.42 * S), 0], [2, Math.min(L.wallD * 0.5 + 0.62 * S, maxStepZ), 0.06 * S]]) {
        const step = makeMesh(`garden_wafer_step_${si}`, stepGeo, matCookieDark);
        step.position.set(L.doorX + sxOff, plinthTopY + 0.018 * S, sz);
        step.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(step);
    }
    stepGeo.dispose();

    // --- 2. Tapered Cookie Walls, Icing Skirt & Wafer Corner Pillars ---
    const wallBaseY = plinthTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('cookie_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matCookie));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const icingSkirt = makeMesh('icing_base_skirt', makeRoundedBox(L.wallW + 0.14 * S, 0.42 * S, L.wallD + 0.14 * S, 0.08 * S, 2, 2.4), matIcing);
    icingSkirt.position.set(0, wallBaseY + 0.21 * S, 0);
    animGroup.add(icingSkirt);

    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.05 * S, 2, 2.45));
    const capBeadGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.wallW * 0.475);
            const pz = sz * (L.wallD * 0.475);
            const pillar = makeMesh(`wafer_pillar_${tag}`, pillarGeo, matCookieDark);
            pillar.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            animGroup.add(pillar);

            const bead = makeMesh(`icing_corner_cap_${tag}`, capBeadGeo, matIcing);
            bead.position.set(px, wallBaseY + 0.44 * S, pz);
            animGroup.add(bead);
        }
    }
    pillarGeo.dispose();
    capBeadGeo.dispose();

    // --- 3. Flared Frosted Roof & Matching X-Ridge Cookie Gables ---
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('iced_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.025 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`cookie_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCookie);
        gable.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Thick piped icing ridge roll & peppermint end buttons
    const ridgeRoll = markNamedPart(makeMesh('icing_ridge_roll', makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.28 * S, 0.09 * S, 2, 2.35), matIcing));
    ridgeRoll.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeRoll);

    const btnGeo = makeLatheProfile([[0, -0.05 * S], [0.16 * S, -0.05 * S], [0.18 * S, 0], [0.15 * S, 0.05 * S], [0, 0.06 * S]], 14);
    for (const sgn of [-1, 1]) {
        const btn = makeMesh(`ridge_candy_btn_${sgn > 0 ? 'l' : 'r'}`, btnGeo, matCandyA);
        btn.position.set(sgn * (L.roofW * 0.5 + 0.09 * S), roofBaseY + L.pitchH + 0.07 * S, 0);
        btn.rotation.z = sgn * -Math.PI * 0.5;
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // Structural roofStyle branching: scalloped_icing vs wafer_shingle
    if (roofStyle === 'scalloped_icing') {
        const dripGeo = makeLatheProfile([
            [0, -0.22 * S], [0.065 * S, -0.18 * S], [0.105 * S, -0.07 * S],
            [0.115 * S, 0.04 * S], [0.09 * S, 0.11 * S], [0, 0.12 * S]
        ], 10);
        const dripCount = 5;
        for (const sz of [-1, 1]) {
            const ez = sz * (L.roofD * 0.485);
            const ey = roofBaseY + evalFlaredRoofY(0, ez, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.06 * S;
            for (let i = 0; i < dripCount; i++) {
                const dx = -L.roofW * 0.38 + (i / (dripCount - 1)) * L.roofW * 0.76;
                const drip = makeMesh(`icing_drip_${sz > 0 ? 'f' : 'b'}_${i + 1}`, dripGeo, matIcing);
                drip.position.set(dx, ey - (i % 2 === 0 ? 0.02 * S : 0), ez);
                animGroup.add(drip);
            }
        }
        dripGeo.dispose();

        const gumGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 });
        const roofDropCoords = [
            [-0.30, 0.24, true], [0.02, 0.30, false], [0.32, 0.22, true],
            [-0.28, -0.24, false], [0.05, -0.29, true], [0.30, -0.23, false]
        ];
        roofDropCoords.forEach(([fx, fz, isA], idx) => {
            const gx = fx * L.roofW;
            const gz = fz * L.roofD;
            const gy = roofBaseY + evalFlaredRoofY(gx, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.45;
            const drop = makeMesh(`roof_gumdrop_${idx + 1}`, gumGeo, isA ? matCandyA : matCandyB);
            drop.position.set(gx, gy, gz);
            animGroup.add(drop);
        });
        gumGeo.dispose();
    } else {
        const tileGeo = makeRoundedBox(0.86 * S, 0.11 * S, 0.56 * S, 0.03 * S, 2, 2.45);
        const slopePitch = Math.atan2(L.pitchH, L.roofD * 0.5);
        for (const sz of [-1, 1]) {
            for (let r = 0; r < 2; r++) {
                const fz = sz * (0.18 + r * 0.20);
                const tz = fz * L.roofD;
                for (let c = 0; c < 3; c++) {
                    const tx = (-0.28 + c * 0.28 + (r % 2) * 0.04) * L.roofW;
                    const ty = roofBaseY + evalFlaredRoofY(tx, tz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.42;
                    const tile = makeMesh(`wafer_shingle_${sz > 0 ? 'f' : 'b'}_${r}_${c}`, tileGeo, (r + c) % 2 === 0 ? matCookieDark : matIcing);
                    tile.position.set(tx, ty, tz);
                    tile.rotation.x = sz * slopePitch * 0.88;
                    animGroup.add(tile);
                }
            }
        }
        tileGeo.dispose();
    }

    // --- 4. Recessed Front Cookie Door, Caramel Handle & Frosted Porch Awning ---
    const doorFrame = markNamedPart(makeMesh('cookie_front_door', makeRecessedPanel(1.08 * S, 1.68 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.025 * S), matIcing));
    doorFrame.position.set(L.doorX, wallBaseY + 0.84 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('cookie_door_leaf', makeRoundedBox(0.80 * S, 1.44 * S, 0.08 * S, 0.02 * S, 1, 2.5), matCookieDark);
    doorLeaf.position.set(L.doorX, wallBaseY + 0.82 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorLeaf);

    const knobGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    const doorKnob = makeMesh('cookie_door_knob', knobGeo, matCaramel);
    doorKnob.position.set(L.doorX + 0.27 * S, wallBaseY + 0.78 * S, L.wallD * 0.5 + 0.10 * S);
    animGroup.add(doorKnob);
    knobGeo.dispose();

    const porchAwning = makeMesh('frosted_porch_awning', makeRoundedBox(1.52 * S, 0.15 * S, 0.74 * S, 0.045 * S, 2, 2.35), matIcing);
    porchAwning.position.set(L.doorX, wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.34 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_candy_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.56 * S, wallBaseY + 1.34 * S, L.wallD * 0.5 - 0.02 * S],
            [L.doorX + sgn * 0.56 * S, wallBaseY + 1.76 * S, L.wallD * 0.5 + 0.56 * S],
            0.048 * S, matCandyA, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Front circular royal-icing wreath medallion above door
    mountSurfaceDecal('cottage_lintel_medallion', doorFrame, wreathDecalMat, [0.44 * S, 0.44 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // --- 5. Four-Sided Frosted Windows (Front, Back, Left, Right) ---
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.20 * S, 0.09 * S, 0.11 * S, 0.02 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.64 * S, 0.04 * S, 0.012 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.98 * S, 0.11 * S, 0.26 * S, 0.035 * S, 2, 2.4);
    const winMullionV = makeRoundedBox(0.055 * S, 0.64 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const winMullionH = makeRoundedBox(0.62 * S, 0.055 * S, 0.045 * S, 0.01 * S, 1, 2.5);

    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, L.wallW * 0.24, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, -L.wallW * 0.16, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`cookie_win_frame_${wi}`, winFrameGeo, matIcing);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wg = makeMesh(`cookie_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.025 * S, winY, wz + nz * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`cookie_win_mullion_v_${wi}`, winMullionV, matIcing);
        mv.position.set(wx + nx * 0.055 * S, winY, wz + nz * 0.055 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`cookie_win_mullion_h_${wi}`, winMullionH, matIcing);
        mh.position.set(wx + nx * 0.062 * S, winY, wz + nz * 0.062 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`cookie_win_sill_${wi}`, winSillGeo, matCookieDark);
        ws.position.set(wx + nx * 0.05 * S, winY - 0.44 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;

        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    winMullionV.dispose();
    winMullionH.dispose();

    // Rear biscuit oven-arch accent on -Z for rich back_34 view
    const rearCounter = makeMesh('rear_cookie_hearth', makeRoundedBox(1.05 * S, 0.72 * S, 0.34 * S, 0.06 * S, 2, 2.45), matCookieDark);
    rearCounter.position.set(L.wallW * 0.24, wallBaseY + 0.36 * S, -(L.wallD * 0.5 + 0.12 * S));
    const rearIcingTop = makeMesh('rear_hearth_icing', makeRoundedBox(1.14 * S, 0.12 * S, 0.42 * S, 0.04 * S, 2, 2.4), matIcing);
    rearIcingTop.position.set(L.wallW * 0.24, wallBaseY + 0.74 * S, -(L.wallD * 0.5 + 0.12 * S));
    animGroup.add(rearCounter, rearIcingTop);

    // --- 6. Asymmetric Candy Chimney, Hanging Peppermint Sign & Garden Props ---
    let chimneyTopPos = null;
    if (hasCandyChimneyAndGarden) {
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.32 * S;
        const chimney = markNamedPart(makeMesh('candy_wafer_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.06 * S, 2, 2.45, 0.88), matCookieDark));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);

        const chimRim = makeMesh('chimney_icing_rim', makeRoundedBox(0.88 * S, 0.20 * S, 0.88 * S, 0.07 * S, 2, 2.35), matIcing);
        chimRim.position.set(chimX, wallBaseY + chimH + 0.05 * S, chimZ);

        const puff1 = makeMesh('marshmallow_puff_1', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.1 }), matIcing);
        puff1.position.set(chimX - 0.05 * S, wallBaseY + chimH + 0.26 * S, chimZ + 0.03 * S);
        const puff2 = makeMesh('marshmallow_puff_2', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.1, scaleY: 0.88, scaleZ: 1.05 }), matIcing);
        puff2.position.set(chimX + 0.12 * S, wallBaseY + chimH + 0.44 * S, chimZ - 0.06 * S);
        animGroup.add(chimney, chimRim, puff1, puff2);
        chimneyTopPos = [chimX, wallBaseY + chimH + 0.56 * S, chimZ];

        // Hanging peppermint sign on front-right wall with twin caramel chains
        const signX = L.wallW * 0.36;
        const signZ = L.wallD * 0.5 + 0.38 * S;
        makeStrutBetween('sign_caramel_arm', [signX, wallBaseY + 2.02 * S, L.wallD * 0.47], [signX, wallBaseY + 2.02 * S, signZ + 0.34 * S], 0.032 * S, matCaramel, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('peppermint_sign_board', makeRoundedBox(0.10 * S, 0.52 * S, 0.52 * S, 0.04 * S, 2, 2.4), matIcing));
        signBoard.position.set(signX, wallBaseY + 1.56 * S, signZ + 0.08 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.02 * S, signZ + 0.08 * S + dz], [signX, wallBaseY + 1.80 * S, signZ + 0.08 * S + dz], 0.013 * S, matCaramel, { parent: animGroup, embed: 0.018 * S });
        }
        mountSurfaceDecal('peppermint_sign_face_l', signBoard, peppermintDecalMat, [0.42 * S, 0.42 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });
        mountSurfaceDecal('peppermint_sign_face_r', signBoard, peppermintDecalMat, [0.42 * S, 0.42 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Clamped garden lollipop posts & gumdrop bushes strictly inside plinth footprint
        const clampX = (x, r) => Math.max(-(L.plinthW * 0.5 - r - 0.08 * S), Math.min(L.plinthW * 0.5 - r - 0.08 * S, x));
        const clampZ = (z, r) => Math.max(-(L.plinthD * 0.5 - r - 0.08 * S), Math.min(L.plinthD * 0.5 - r - 0.08 * S, z));

        const lolliHeadGeo = makeLatheProfile([
            [0, -0.07 * S], [0.22 * S, -0.07 * S], [0.25 * S, 0], [0.22 * S, 0.07 * S], [0, 0.07 * S]
        ], 16);
        const lolliSpots = [
            [1, clampX(-L.wallW * 0.44, 0.26 * S), clampZ(L.wallD * 0.5 + 0.34 * S, 0.26 * S), 0.78 * S, matCandyA],
            [2, clampX(L.wallW * 0.45, 0.26 * S), clampZ(L.wallD * 0.5 + 0.30 * S, 0.26 * S), 0.68 * S, matCandyB]
        ];
        for (const [li, lx, lz, lh, lMat] of lolliSpots) {
            makeStrutBetween(`garden_lollipop_stem_${li}`, [lx, plinthTopY - 0.03 * S, lz], [lx, plinthTopY + lh, lz], 0.032 * S, matIcing, { parent: animGroup, embed: 0.02 * S });
            const lHead = makeMesh(`garden_lollipop_head_${li}`, lolliHeadGeo, lMat);
            lHead.position.set(lx, plinthTopY + lh + 0.16 * S, lz);
            lHead.rotation.x = Math.PI * 0.5;
            lHead.rotation.z = (li === 1 ? 0.22 : -0.18);
            animGroup.add(lHead);
        }
        lolliHeadGeo.dispose();

        const gumBushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.18, scaleY: 0.86, scaleZ: 1.12 });
        const bushSpots = [
            [1, clampX(L.wallW * 0.26, 0.34 * S), clampZ(L.wallD * 0.5 + 0.32 * S, 0.34 * S), matCandyB],
            [2, clampX(-L.wallW * 0.36, 0.34 * S), clampZ(-(L.wallD * 0.5 + 0.30 * S), 0.34 * S), matCandyA],
            [3, clampX(L.wallW * 0.44, 0.34 * S), clampZ(-0.45 * S, 0.34 * S), matCandyB]
        ];
        for (const [bi, bx, bz, bMat] of bushSpots) {
            const bush = makeMesh(`garden_gumdrop_bush_${bi}`, gumBushGeo, bMat);
            bush.position.set(bx, plinthTopY + 0.16 * S, bz);
            animGroup.add(bush);
        }
        gumBushGeo.dispose();
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [L.doorX, plinthTopY, L.wallD * 0.5 + 0.28 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], {
            accepts: ['vfx_status', 'vfx_trail']
        });
    }

    addAutoCollider([plinth, wallMesh], { name: 'col_cottage_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeHalfD = Math.hypot(L.pitchH, L.roofD * 0.5) * 0.5;
    addCollider({
        name: 'col_cottage_roof_f', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeHalfD],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_cottage_roof_b', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeHalfD],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}