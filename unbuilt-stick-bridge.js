// Asset: unbuilt_stick_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m grid-locked unbuilt stick bridge span with twin log stringers, partial lashed deck, timber cribs, and construction staging.
// Rig: static_diorama | Pivot: bottom-center | AlignMode: locked (6.000m Z)

export const meta = {
    id: 'unbuilt_stick_bridge',
    name: 'Unbuilt Stick Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'under_construction_span'],
    sceneTags: ['bridge', 'stick', 'wood', 'unbuilt', 'construction', 'survival', 'camp', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_pine', options: ['forest_pine', 'swamp_driftwood', 'birch_camp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.92, step: 0.06 },
        laidStickCount: { type: 'number', group: 'structure', default: 6, min: 3, max: 10, step: 1 },
        hasSupplyPile: { type: 'boolean', group: 'structure', default: true },
        hasGuideRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Forest Worksite Span',
            values: { colorway: 'forest_pine', accentColor: '', spanHeight: 0.72, laidStickCount: 6, hasSupplyPile: true, hasGuideRails: true, nightMode: false }
        },
        compact_min: {
            label: 'Early Bare Stringers',
            values: { colorway: 'birch_camp', accentColor: '', spanHeight: 0.56, laidStickCount: 3, hasSupplyPile: false, hasGuideRails: false, nightMode: false }
        },
        grand_max: {
            label: 'High Ravine Near-Done',
            values: { colorway: 'forest_pine', accentColor: '', spanHeight: 0.92, laidStickCount: 10, hasSupplyPile: true, hasGuideRails: true, nightMode: false }
        },
        night_or_state: {
            label: 'Swamp Lantern Watch',
            values: { colorway: 'swamp_driftwood', accentColor: '#FF9E2C', spanHeight: 0.76, laidStickCount: 5, hasSupplyPile: true, hasGuideRails: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Driftwood Open Span',
            values: { colorway: 'swamp_driftwood', accentColor: '#00E5FF', spanHeight: 0.68, laidStickCount: 8, hasSupplyPile: false, hasGuideRails: true, nightMode: false }
        }
    },
    relatedAssets: ['completed_stick_bridge', 'rope_suspension_footbridge', 'camp_timber_sawhorse', 'river_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_pine', 'swamp_driftwood', 'birch_camp'], 'forest_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanHeight = clamp(options.spanHeight, 0.56, 0.92, 0.72);
    const laidStickCount = clampInt(options.laidStickCount, 3, 10, 6);
    const hasSupplyPile = options.hasSupplyPile !== undefined ? Boolean(options.hasSupplyPile) : true;
    const hasGuideRails = options.hasGuideRails !== undefined ? Boolean(options.hasGuideRails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, spanHeight, laidStickCount, hasSupplyPile, hasGuideRails, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forest_pine: {
            earth: '#5B4938', stone: '#7C848E', bark: '#8B5E38', cutWood: '#C99B63',
            rope: '#D2B484', metal: '#434B54', glow: '#FF9E2C', moss: '#4E7D44'
        },
        swamp_driftwood: {
            earth: '#46423A', stone: '#687173', bark: '#6E6659', cutWood: '#A89B86',
            rope: '#BFB091', metal: '#3B4248', glow: '#FF9E2C', moss: '#466848'
        },
        birch_camp: {
            earth: '#6D5843', stone: '#8B9098', bark: '#CFC6B6', cutWood: '#DFC394',
            rope: '#D6B987', metal: '#505964', glow: '#FFAE42', moss: '#5C914B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bedW: 4.8,
        bedH: 0.14,
        bankW: 4.4,
        bankD: 1.18,
        deckTopY: spanHeight,
        bridgeW: 2.34,
        stringerX: 0.86,
        rStringer: 0.105,
        rStick: 0.056,
        railX: 1.30,
        railH: 0.86,
        laidStickCount,
        hasSupplyPile,
        hasGuideRails
    });

    const matEarth = makeMat('mat_bridge_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_bridge_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matBark = makeMat('mat_stick_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.75, metalness: 0.02, microTexture: true, microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matCutWood = makeMat('mat_timber_cut', 'wood_natural', {
        color: pal.cutWood, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
    });
    const matMetal = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const pctDone = Math.round((L.laidStickCount / 16) * 100);
    const matBlueprint = makeCanvasDecal('mat_bridge_blueprint', (ctx, w, h) => {
        ctx.fillStyle = '#E8D8B8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3E24';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3B2818';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STICK BRIDGE', w * 0.5, 76, w - 64);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(56, 196);
        ctx.lineTo(w - 56, 196);
        ctx.moveTo(56, 232);
        ctx.lineTo(w - 56, 232);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = '#8B5E38';
            ctx.fillRect(72 + i * 38, 178, 22, 72);
            ctx.fillRect(w - 94 - i * 38, 178, 22, 72);
        }
        ctx.setLineDash([12, 10]);
        ctx.strokeStyle = '#B84A2C';
        ctx.lineWidth = 5;
        ctx.strokeRect(232, 172, 48, 84);
        ctx.setLineDash([]);
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(68, 304, w - 136, 36);
        ctx.fillStyle = '#D48A2C';
        ctx.fillRect(74, 310, Math.max(24, Math.round(((w - 148) * pctDone) / 100)), 24);
        ctx.fillStyle = '#3B2818';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(`BUILD: ${pctDone}%`, w * 0.5, 392, w - 64);
    }, { width: 512, height: 448, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_earth) matByName.mat_bridge_earth.color.set(p.earth);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_stick_bark) matByName.mat_stick_bark.color.set(p.bark);
        if (matByName.mat_timber_cut) matByName.mat_timber_cut.color.set(p.cutWood);
        if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.metal);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.25);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    // 1. Continuous 6.000m grounded riverbed slab (flatAxes Z for flush modular tiling)
    const riverbed = markNamedPart(makeMesh(
        'bridge_riverbed_slab',
        makeRoundedBox(L.bedW, L.bedH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matEarth
    ));
    riverbed.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(riverbed);

    // Subtle stone gravel gully strips along the mid-span creek bed
    const gravelStrip = makeMesh(
        'creek_gravel_strip',
        makeRoundedBox(L.bedW - 0.36, 0.04, 3.24, 0.015, { segments: 1, smoothness: 2.4 }),
        matStone
    );
    gravelStrip.position.set(0, L.bedH + 0.005, 0);
    animGroup.add(gravelStrip);

    // Sculpted river boulders nestled along the creek bed
    const rockSpecs = [
        [-1.65, -0.85, 0.24, 1.25, 0.62, 1.05],
        [-1.32, 0.58, 0.19, 1.10, 0.58, 1.20],
        [1.58, -0.45, 0.26, 1.30, 0.65, 0.95],
        [1.22, 0.92, 0.18, 1.05, 0.55, 1.15],
        [-0.35, -0.30, 0.15, 1.20, 0.45, 0.95],
        [0.48, 0.22, 0.17, 1.15, 0.48, 1.10]
    ];
    for (const [idx, [rx, rz, rad, sx, sy, sz]] of rockSpecs.entries()) {
        const rockGeo = makeSmoothBlob(rad, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + idx * 17 });
        const rock = makeMesh(`creek_boulder_${idx + 1}`, rockGeo, idx % 3 === 0 ? matMoss : matStone);
        rock.position.set(rx, L.bedH + rad * sy * 0.35, rz);
        rock.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(rock);
    }

    // 2. Opposite Earth & Stone-Cribbed Abutment Banks (flush at z = ±3.000m)
    const bankH = L.deckTopY - L.bedH + 0.04;
    const bankInnerZ = L.halfSnap - L.bankD;
    const bankCenterZ = L.halfSnap - L.bankD * 0.5;
    const cribTierCount = 3;
    const cribStepH = (L.deckTopY - L.bedH) / cribTierCount;

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'entry' : 'exit';
        const bank = markNamedPart(makeMesh(
            `abutment_bank_${tag}`,
            makeRoundedBox(L.bankW, bankH, L.bankD, 0.025, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matEarth
        ));
        bank.position.set(0, L.bedH - 0.04 + bankH * 0.5, sgn * bankCenterZ);
        animGroup.add(bank);

        // Stepped stone retaining apron & timber crib wall facing the ravine
        const apron = makeMesh(
            `abutment_stone_apron_${tag}`,
            makeRoundedBox(L.bridgeW + 0.88, 0.18, 0.44, 0.02, { segments: 1, smoothness: 2.5 }),
            matStone
        );
        apron.position.set(0, L.bedH + 0.06, sgn * (bankInnerZ - 0.10));
        animGroup.add(apron);

        // Horizontal crib logs stacked cleanly with slight X inset to avoid coplanar overlap
        for (let t = 0; t < cribTierCount; t++) {
            const logY = L.bedH + 0.08 + t * cribStepH + cribStepH * 0.36;
            const logW = L.bridgeW + 0.62 - t * 0.08;
            const cribLog = makeMesh(
                `crib_wall_log_${tag}_${t + 1}`,
                makeTaperedTube(
                    [[-logW * 0.5, 0, 0], [0, 0.012, 0.008 * sgn], [logW * 0.5, 0, 0]],
                    [0.082, 0.088, 0.080], 6, 7
                ),
                matBark
            );
            cribLog.position.set(0, logY, sgn * (bankInnerZ - 0.05 + t * 0.014));
            animGroup.add(cribLog);
        }

        // Driven vertical timber anchor pilings flanking each abutment face
        for (const px of [-L.stringerX - 0.26, L.stringerX + 0.26]) {
            const pileTag = px > 0 ? 'l' : 'r';
            const pileH = L.deckTopY + 0.18;
            const pileGeo = makeTaperedTube(
                [[0, 0, 0], [0, pileH * 0.5, 0], [0, pileH, 0]],
                [0.095, 0.086, 0.074], 5, 7
            );
            const pile = markNamedPart(makeMesh(`crib_piling_${tag}_${pileTag}`, pileGeo, matBark));
            pile.position.set(px, L.bedH - 0.03, sgn * (bankInnerZ - 0.12));
            pile.rotation.z = (rand() - 0.5) * 0.05;
            animGroup.add(pile);

            const cap = makeMesh(
                `crib_piling_cap_${tag}_${pileTag}`,
                makeRoundedBox(0.12, 0.025, 0.12, 0.008, 1, 2.5),
                matCutWood
            );
            cap.position.set(px, L.bedH - 0.03 + pileH - 0.005, sgn * (bankInnerZ - 0.12));
            animGroup.add(cap);
        }

        // Approach turf / path border slabs on top of abutment edges
        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const verge = makeMesh(
                `bank_verge_${tag}_${sideTag}`,
                makeRoundedBox(0.86, 0.05, L.bankD - 0.06, 0.015, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
                matMoss
            );
            verge.position.set(sideSgn * (L.bridgeW * 0.5 + 0.52), L.deckTopY + 0.015, sgn * (bankCenterZ + 0.02));
            animGroup.add(verge);
        }
    }

    // 3. Main Structural Stick Stringers (3 longitudinal logs spanning across the ravine)
    const stringerY = L.deckTopY - L.rStringer * 0.85;
    const stringerSpanZ = bankInnerZ + 0.56;
    const stringerXs = [-L.stringerX, 0, L.stringerX];

    for (const [idx, sx] of stringerXs.entries()) {
        const sTag = idx === 0 ? 'r' : idx === 1 ? 'c' : 'l';
        const rBase = idx === 1 ? L.rStringer * 0.86 : L.rStringer;
        const archLift = 0.055;
        const pts = [
            [sx, stringerY - 0.02, -stringerSpanZ],
            [sx + (rand() - 0.5) * 0.03, stringerY + archLift * 0.65, -stringerSpanZ * 0.45],
            [sx + (rand() - 0.5) * 0.02, stringerY + archLift, 0],
            [sx + (rand() - 0.5) * 0.03, stringerY + archLift * 0.65, stringerSpanZ * 0.45],
            [sx, stringerY - 0.02, stringerSpanZ]
        ];
        const stringer = markNamedPart(makeMesh(
            `bridge_stringer_${sTag}`,
            makeTaperedTube(pts, [rBase * 0.96, rBase * 1.04, rBase, rBase * 1.02, rBase * 0.94], 10, 8),
            matBark
        ));
        animGroup.add(stringer);

        // Diagonal knee-brace sticks from crib pilings up to underside of outer stringers
        if (idx !== 1) {
            for (const endSgn of [-1, 1]) {
                const eTag = endSgn < 0 ? 'entry' : 'exit';
                const brace = makeStrutBetween(
                    `stringer_brace_${sTag}_${eTag}`,
                    [sx, L.bedH + 0.14, endSgn * (bankInnerZ - 0.06)],
                    [sx, stringerY - 0.02, endSgn * (bankInnerZ - 0.72)],
                    [0.052, 0.048], matBark, { embed: 0.04, radialSeg: 6, parent: animGroup }
                );
                brace.castShadow = true;
            }
        }
    }

    // 4. Partially Laid Stick Planks (leaving a clear unbuilt gap across the middle span)
    const entryCount = Math.ceil(L.laidStickCount * 0.55);
    const exitCount = L.laidStickCount - entryCount;
    const stickPitch = 0.21;
    const lashGeo = new THREE.TorusGeometry(L.rStick * 1.38, 0.020, 5, 10);

    const placeDeckStick = (name, zPos, yawSkew, lengthScale, isLoose) => {
        const halfLen = (L.bridgeW * 0.5 + 0.06) * lengthScale;
        const archFrac = Math.max(0, 1 - Math.abs(zPos) / stringerSpanZ);
        const yStick = stringerY + 0.055 * Math.sin(archFrac * Math.PI * 0.5) + L.rStringer * 0.76 + L.rStick * 0.55;
        const rMid = L.rStick * (0.94 + rand() * 0.14);
        const stickPts = [
            [-halfLen, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.02],
            [-halfLen * 0.35, 0.008, (rand() - 0.5) * 0.018],
            [halfLen * 0.35, 0.006, (rand() - 0.5) * 0.018],
            [halfLen, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.02]
        ];
        const stick = makeMesh(
            name,
            makeTaperedTube(stickPts, [rMid * 0.88, rMid * 1.05, rMid * 0.98, rMid * 0.84], 7, 7),
            matBark
        );
        stick.position.set((rand() - 0.5) * 0.05, yStick, zPos);
        stick.rotation.y = yawSkew;
        stick.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(stick);

        if (!isLoose) {
            for (const lx of [-L.stringerX, L.stringerX]) {
                const lTag = lx > 0 ? 'l' : 'r';
                const lash = makeMesh(`${name}_lash_${lTag}`, lashGeo, matRope);
                lash.position.set(lx, yStick - L.rStick * 0.55, zPos + lx * Math.sin(-yawSkew) * 0.4);
                lash.rotation.set(Math.PI * 0.28, yawSkew + Math.PI * 0.25, Math.PI * 0.18);
                animGroup.add(lash);
            }
        }
    };

    for (let i = 0; i < entryCount; i++) {
        const zPos = -bankInnerZ - 0.08 + i * stickPitch;
        const isLast = i === entryCount - 1;
        placeDeckStick(
            `deck_stick_entry_${i + 1}`,
            zPos,
            isLast ? 0.14 : (rand() - 0.5) * 0.06,
            isLast ? 0.96 : 0.94 + rand() * 0.12,
            isLast
        );
    }
    for (let i = 0; i < exitCount; i++) {
        const zPos = bankInnerZ + 0.08 - i * stickPitch;
        const isLast = i === exitCount - 1;
        placeDeckStick(
            `deck_stick_exit_${i + 1}`,
            zPos,
            isLast ? -0.11 : (rand() - 0.5) * 0.06,
            isLast ? 0.95 : 0.94 + rand() * 0.12,
            isLast
        );
    }
    lashGeo.dispose();

    // 5. Optional Temporary Guide Rails & Hanging Camp Lantern
    if (L.hasGuideRails) {
        const postZs = [-2.42, -1.68, 1.68, 2.42];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.railX;
            const postTops = [];
            for (const [idx, pz] of postZs.entries()) {
                const isInner = Math.abs(pz) < 2.0;
                const baseY = isInner ? L.bedH + 0.04 : L.deckTopY - 0.12;
                const topY = L.deckTopY + L.railH + (idx === 2 && sgn > 0 ? 0.42 : 0);
                const postH = topY - baseY;
                const post = makeMesh(
                    `guide_stake_${tag}_${idx + 1}`,
                    makeTaperedTube([[0, 0, 0], [0, postH * 0.5, 0], [0, postH, 0]], [0.056, 0.048, 0.040], 5, 6),
                    matBark
                );
                post.position.set(px, baseY, pz);
                post.rotation.z = sgn * 0.03;
                animGroup.add(post);
                postTops.push([px, L.deckTopY + L.railH - 0.08, pz]);

                // Amber night-visible reflective marker bands on inner gap-edge warning posts
                if (isInner) {
                    const marker = makeMesh(
                        `gap_warning_band_${tag}_${idx + 1}`,
                        makeRoundedBox(0.11, 0.06, 0.11, 0.015, 1, 2.5),
                        matGlow,
                        false
                    );
                    marker.position.set(px, L.deckTopY + L.railH - 0.16, pz);
                    animGroup.add(marker);
                }
            }

            // Sagging hemp guide-rope running from entry bank across the unbuilt gap to exit bank
            const ropePts = [
                postTops[0],
                [px, postTops[0][1] - 0.04, -2.05],
                postTops[1],
                [px, postTops[1][1] - 0.16, 0],
                postTops[2],
                [px, postTops[2][1] - 0.04, 2.05],
                postTops[3]
            ];
            const guideRope = markNamedPart(makeMesh(
                `guide_rope_${tag}`,
                makeTaperedTube(ropePts, 0.022, 14, 6),
                matRope
            ));
            animGroup.add(guideRope);
        }

        // Cantilevered wooden crook & hanging iron camp lantern on exit-left tall post (+X, +1.68)
        const postX = L.railX;
        const postZ = 1.68;
        const crookY = L.deckTopY + L.railH + 0.34;
        const lanternX = postX - 0.34;
        const lanternTopY = crookY - 0.04;

        const crookArm = makeStrutBetween(
            'lantern_crook_arm',
            [postX + 0.04, crookY, postZ],
            [lanternX - 0.02, crookY + 0.03, postZ],
            [0.034, 0.028], matBark, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
        crookArm.castShadow = true;

        const crookBrace = makeStrutBetween(
            'lantern_crook_brace',
            [postX, crookY - 0.24, postZ],
            [postX - 0.20, crookY + 0.01, postZ],
            [0.024, 0.022], matBark, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
        crookBrace.castShadow = true;

        const hookStem = makeStrutBetween(
            'lantern_hook_stem',
            [lanternX, crookY + 0.02, postZ],
            [lanternX, lanternTopY - 0.09, postZ],
            [0.012, 0.012], matMetal, { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
        hookStem.castShadow = true;

        const lanternCapGeo = makeLatheProfile([
            [0, 0.09], [0.035, 0.08], [0.115, 0.02], [0.125, 0.0], [0.095, -0.01], [0, -0.01]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', bakeConvexEdgeHighlight(lanternCapGeo), matMetal));
        lanternCap.position.set(lanternX, lanternTopY - 0.14, postZ);
        animGroup.add(lanternCap);

        const lanternBaseGeo = makeLatheProfile([
            [0, 0.02], [0.095, 0.02], [0.110, 0.0], [0.095, -0.045], [0, -0.045]
        ], 10);
        const lanternBase = makeMesh('camp_lantern_base', bakeConvexEdgeHighlight(lanternBaseGeo), matMetal);
        lanternBase.position.set(lanternX, lanternTopY - 0.34, postZ);
        animGroup.add(lanternBase);

        const lanternGlassGeo = makeLatheProfile([
            [0, 0.095], [0.078, 0.095], [0.084, 0.045], [0.076, -0.095], [0, -0.095]
        ], 10);
        const lanternGlass = makeMesh('camp_lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(lanternX, lanternTopY - 0.24, postZ);
        animGroup.add(lanternGlass);

        const lanternCoreGeo = makeLatheProfile([
            [0, 0.055], [0.032, 0.02], [0.038, -0.015], [0.024, -0.048], [0, -0.052]
        ], 8);
        const lanternCore = markNamedPart(makeMesh('camp_lantern_core', lanternCoreGeo, matGlow, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.245, postZ);
        animGroup.add(lanternCore);

        for (let ci = 0; ci < 3; ci++) {
            const ang = (ci * Math.PI * 2) / 3;
            const cx = lanternX + Math.cos(ang) * 0.092;
            const cz = postZ + Math.sin(ang) * 0.092;
            makeStrutBetween(
                `lantern_cage_rib_${ci + 1}`,
                [cx, lanternTopY - 0.14, cz],
                [cx, lanternTopY - 0.33, cz],
                [0.009, 0.009], matMetal, { embed: 0.015, radialSeg: 5, parent: animGroup }
            );
        }
    }

    // 6. Optional Construction Supply Pile, Stump + Mallet & Blueprint Signboard
    if (L.hasSupplyPile) {
        // Bundled spare sticks on entry-left (+X, -Z) bank
        const bundleX = 1.48;
        const bundleZ = -2.38;
        const bundleOffsets = [
            [-0.12, 0.045], [0.0, 0.048], [0.12, 0.045],
            [-0.06, 0.135], [0.06, 0.138]
        ];
        for (const [bi, [ox, oy]] of bundleOffsets.entries()) {
            const spareStick = makeMesh(
                `spare_stick_${bi + 1}`,
                makeTaperedTube([[-0.56, 0, 0], [0, 0.008, 0], [0.56, 0, 0]], [0.048, 0.054, 0.046], 6, 6),
                matBark
            );
            spareStick.position.set(bundleX + ox * 0.35, L.deckTopY + oy, bundleZ + ox);
            spareStick.rotation.y = 0.28 + (rand() - 0.5) * 0.08;
            animGroup.add(spareStick);
        }

        // Rope straps tying the spare stick bundle
        for (const strapOff of [-0.26, 0.26]) {
            const strap = makeMesh(
                `bundle_strap_${strapOff > 0 ? 'a' : 'b'}`,
                makeRoundedBox(0.05, 0.20, 0.36, 0.018, 1, 2.4),
                matRope
            );
            strap.position.set(bundleX + Math.cos(0.28) * strapOff, L.deckTopY + 0.095, bundleZ - Math.sin(0.28) * strapOff);
            strap.rotation.y = 0.28;
            animGroup.add(strap);
        }

        // Coiled hemp rope spool beside the bundle
        const coilGeo = makeLatheProfile([
            [0, 0.0], [0.18, 0.0], [0.19, 0.05], [0.175, 0.11], [0.16, 0.15],
            [0.09, 0.15], [0.085, 0.04], [0, 0.04]
        ], 12);
        const ropeCoil = markNamedPart(makeMesh('supply_rope_coil', coilGeo, matRope));
        ropeCoil.position.set(1.74, L.deckTopY - 0.015, -2.02);
        animGroup.add(ropeCoil);

        // Timber work-stump + builder's wooden mallet on entry-right (-X, -Z) bank
        const stumpX = -1.56;
        const stumpZ = -2.26;
        const stumpH = 0.42;
        const stumpGeo = makeLatheProfile([
            [0, 0], [0.24, 0], [0.21, 0.10], [0.19, stumpH - 0.03], [0.185, stumpH], [0, stumpH]
        ], 10);
        const workStump = markNamedPart(makeMesh('builder_work_stump', stumpGeo, matBark));
        workStump.position.set(stumpX, L.deckTopY - 0.02, stumpZ);
        animGroup.add(workStump);

        const stumpTop = makeMesh(
            'builder_work_stump_top',
            makeLatheProfile([[0, 0], [0.176, 0], [0.176, 0.018], [0, 0.018]], 10),
            matCutWood
        );
        stumpTop.position.set(stumpX, L.deckTopY - 0.02 + stumpH - 0.004, stumpZ);
        animGroup.add(stumpTop);

        const malletHead = markNamedPart(makeMesh(
            'builder_mallet_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.22, 0.016, 1, 2.5)),
            matCutWood
        ));
        malletHead.position.set(stumpX - 0.02, L.deckTopY - 0.02 + stumpH + 0.062, stumpZ - 0.02);
        malletHead.rotation.y = 0.52;
        animGroup.add(malletHead);

        const malletHandle = makeStrutBetween(
            'builder_mallet_handle',
            [stumpX - 0.02, L.deckTopY - 0.02 + stumpH + 0.062, stumpZ - 0.02],
            [stumpX + 0.28, L.deckTopY - 0.02 + stumpH + 0.042, stumpZ + 0.14],
            [0.022, 0.026], matBark, { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
        malletHandle.castShadow = true;

        // Staked wooden Blueprint Signboard on entry-right edge facing +Z
        const signX = -1.62;
        const signZ = -2.68;
        const signCenterY = L.deckTopY + 0.72;
        for (const sxOff of [-0.24, 0.24]) {
            const sp = makeStrutBetween(
                `sign_post_${sxOff > 0 ? 'l' : 'r'}`,
                [signX + sxOff, L.deckTopY - 0.04, signZ],
                [signX + sxOff, signCenterY + 0.18, signZ],
                [0.036, 0.032], matBark, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            sp.castShadow = true;
        }
        const signBoard = markNamedPart(makeMesh(
            'bridge_blueprint_signboard',
            makeRecessedPanel(0.74, 0.58, 0.07, 0.05, 0.024, 0.008, { face: '+z' }),
            matCutWood
        ));
        signBoard.position.set(signX, signCenterY, signZ + 0.02);
        animGroup.add(signBoard);

        mountSurfaceDecal('bridge_blueprint_decal', signBoard, matBlueprint, [0.58, 0.44], {
            face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.024, parent: animGroup
        });
    }

    // Standard modular bridge port sockets + role-specific worksite socket
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('worksite_slot', animGroup, [-1.56, L.deckTopY + (L.hasSupplyPile ? 0.42 : 0.0), -2.26], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_unbuilt_stick_bridge', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}