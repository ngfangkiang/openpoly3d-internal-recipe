// Asset: wooden_fishing_pier | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Blueprint: Weathered maritime wooden fishing pier diorama with timber pilings, micro-tilted planks,
// rope balustrade, boarding ladder, harbor lantern post with maritime compass sign, and fishing gear cluster.

export const meta = {
    id: 'wooden_fishing_pier',
    name: 'Wooden Fishing Pier',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['waterfront_pier', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['pier', 'dock', 'fishing', 'wooden', 'maritime', 'coastal', 'harbor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_bleached', options: ['sun_bleached', 'weathered_oak', 'harbor_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.4 },
        pierWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.2, step: 0.2 },
        hasLanternAndGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun-Bleached Pier',
            values: { colorway: 'sun_bleached', accentColor: '', pierLength: 5.2, pierWidth: 2.6, hasLanternAndGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Jetty',
            values: { colorway: 'weathered_oak', accentColor: '', pierLength: 4.0, pierWidth: 2.2, hasLanternAndGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Harbor Wharf',
            values: { colorway: 'harbor_cedar', accentColor: '', pierLength: 6.4, pierWidth: 3.2, hasLanternAndGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Dock',
            values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', pierLength: 5.2, pierWidth: 2.8, hasLanternAndGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Boarding Pier',
            values: { colorway: 'harbor_cedar', accentColor: '#00E5FF', pierLength: 5.6, pierWidth: 2.6, hasLanternAndGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_rowboat', 'harbor_lantern_post', 'fish_market_stall', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_bleached', 'weathered_oak', 'harbor_cedar'], 'sun_bleached');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierLength = clamp(options.pierLength, 4.0, 6.4, 5.2);
    const pierWidth = clamp(options.pierWidth, 2.2, 3.2, 2.6);
    const hasLanternAndGear = options.hasLanternAndGear !== undefined ? Boolean(options.hasLanternAndGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pierLength, pierWidth, hasLanternAndGear, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_bleached: { wood: '#A98258', woodDark: '#755334', water: '#2E7D96', sand: '#DEC08A', cloth: '#C93B4B', glow: '#FF9E2C' },
        weathered_oak: { wood: '#8B6847', woodDark: '#59402B', water: '#27657A', sand: '#CDB384', cloth: '#2F6FD6', glow: '#FF9E2C' },
        harbor_cedar: { wood: '#9E5D3B', woodDark: '#683A22', water: '#34899E', sand: '#E3C68F', cloth: '#C93B4B', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_bleached;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pilingPairs = pierLength >= 5.6 ? 4 : 3;
    const plankCount = clampInt(Math.round(pierLength / 0.36), 10, 18, 14);

    const L = strictLayout({
        S,
        pierW: pierWidth * S,
        pierD: pierLength * S,
        plinthW: (pierWidth + 1.25) * S,
        plinthH: 0.22 * S,
        plinthD: (pierLength + 1.05) * S,
        deckY: (0.22 + 0.86) * S,
        plankThick: 0.085 * S,
        rPiling: 0.135 * S,
        bollardExtraH: 0.44 * S,
        postH: 0.94 * S,
        lanternPostH: 2.22 * S,
        pilingPairs,
        plankCount,
        shoreBankD: 1.15 * S,
        shoreBankH: 0.28 * S
    });

    const matWood = makeMat('mat_pier_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matSand = makeMat('mat_pier_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_pier_stone', 'stone_mineral', { color: '#78818C', roughness: 0.88, metalness: 0.02 });
    const matWater = makeMat('mat_pier_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.14 });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', { color: '#CBB183', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_pier_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.54, metalness: 0.04 });
    const matCream = makeMat('mat_pier_cream', 'primary_surface', { color: '#FFF6E5', roughness: 0.48, metalness: 0.02 });
    const matGrass = makeMat('mat_pier_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matFish = makeMat('mat_pier_fish', 'organic_skin', { color: '#6DA7C7', roughness: 0.36, metalness: 0.12 });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_pier_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_water) matByName.mat_pier_water.color.set(p.water);
        if (matByName.mat_pier_sand) matByName.mat_pier_sand.color.set(p.sand);
        if (matByName.mat_pier_cloth) matByName.mat_pier_cloth.color.set(p.cloth);
        if (matByName.mat_pier_lantern_glow) {
            matByName.mat_pier_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_pier_lantern_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('pier_water_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matWater));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh('pier_plinth_rim', makeRoundedBox(L.plinthW + 0.04 * S, 0.08 * S, L.plinthD + 0.04 * S, 0.03 * S, 2, 2.5), matStone);
    plinthRim.position.set(0, 0.04 * S, 0);
    animGroup.add(plinthRim);

    const shoreZ = -L.plinthD * 0.5 + L.shoreBankD * 0.5 + 0.08 * S;
    const shoreBank = markNamedPart(makeMesh('pier_shore_bank', makeRoundedBox(L.plinthW - 0.16 * S, L.shoreBankH, L.shoreBankD, 0.09 * S, 2, 2.35, 0.90), matSand));
    shoreBank.position.set(0, L.plinthH + L.shoreBankH * 0.5 - 0.03 * S, shoreZ);
    animGroup.add(shoreBank);

    const shoreRockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05 });
    for (const [ri, rx, rz, sy] of [
        [1, L.pierW * 0.56, shoreZ + 0.24 * S, 0.95],
        [2, -L.pierW * 0.54, shoreZ + 0.18 * S, 0.82]
    ]) {
        const rock = makeMesh(`shore_rock_${ri}`, shoreRockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.14 * S, rz);
        rock.scale.set(1, sy, 1);
        animGroup.add(rock);
    }
    shoreRockGeo.dispose();

    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.86, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.pierW * 0.52, shoreZ - 0.18 * S],
        [2, -L.pierW * 0.52, shoreZ - 0.22 * S]
    ]) {
        const bush = makeMesh(`shore_tuft_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + L.shoreBankH + 0.08 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const pilingX = L.pierW * 0.44;
    const zStart = -L.pierD * 0.44;
    const zEnd = L.pierD * 0.44;
    const pilingYs = [];
    const pilingZs = [];

    const makePilingGeo = (totalH, rBase) => makeLatheProfile([
        [0, 0],
        [rBase * 1.12, 0],
        [rBase * 1.08, totalH * 0.18],
        [rBase * 1.0, totalH * 0.94],
        [rBase * 0.84, totalH],
        [0, totalH]
    ], 12);

    const stdPilingH = L.deckY + L.bollardExtraH - 0.04 * S;
    const stdPilingGeo = makePilingGeo(stdPilingH, L.rPiling);
    const bandGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling + 0.014 * S, 0],
        [L.rPiling + 0.014 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 12);

    for (let i = 0; i < L.pilingPairs; i++) {
        const t = L.pilingPairs > 1 ? i / (L.pilingPairs - 1) : 0.5;
        const pz = zStart + t * (zEnd - zStart);
        pilingZs.push(pz);
        for (const sx of [-1, 1]) {
            const isLanternCorner = hasLanternAndGear && sx > 0 && i === L.pilingPairs - 1;
            const px = sx * pilingX;
            if (isLanternCorner) {
                const tallH = L.deckY + L.lanternPostH - 0.04 * S;
                const tallGeo = makePilingGeo(tallH, L.rPiling * 1.04);
                const tallPost = markNamedPart(makeMesh('pier_lantern_piling', tallGeo, matWoodDark));
                tallPost.position.set(px, 0.04 * S, pz);
                animGroup.add(tallPost);
                pilingYs.push(tallH + 0.04 * S);
            } else {
                const piling = makeMesh(`pier_piling_${sx > 0 ? 'l' : 'r'}_${i + 1}`, stdPilingGeo, matWoodDark);
                piling.position.set(px, 0.04 * S, pz);
                piling.rotation.set((rand() - 0.5) * 0.03, rand() * Math.PI * 2, (rand() - 0.5) * 0.03);
                animGroup.add(piling);
                if (i === L.pilingPairs - 1) {
                    const band = makeMesh(`piling_iron_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matIron);
                    band.position.set(px, L.deckY + L.bollardExtraH - 0.14 * S, pz);
                    animGroup.add(band);
                }
            }
        }

        const crossBeam = makeMesh(`pier_crossbeam_${i + 1}`, makeRoundedBox(L.pierW - 0.08 * S, 0.16 * S, 0.16 * S, 0.025 * S, 1, 2.5), matWoodDark);
        crossBeam.position.set(0, L.deckY - L.plankThick - 0.14 * S, pz);
        animGroup.add(crossBeam);

        const braceBotY = L.plinthH + 0.12 * S;
        const braceTopY = L.deckY - 0.22 * S;
        makeStrutBetween(`pier_xbrace_a_${i + 1}`, [-pilingX, braceBotY, pz], [pilingX, braceTopY, pz], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`pier_xbrace_b_${i + 1}`, [pilingX, braceBotY, pz], [-pilingX, braceTopY, pz], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
    }
    stdPilingGeo.dispose();
    bandGeo.dispose();

    const ropeWrapGeo = wrapRibbonOnSurface(L.rPiling, L.deckY + 0.12 * S, L.deckY + 0.30 * S, {
        turns: 3.5, samples: 36, thickness: 0.022 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round'
    });
    const frontRopeWrap = makeMesh('bollard_rope_wrap_r', ropeWrapGeo, matRope);
    frontRopeWrap.position.set(-pilingX, 0, zEnd);
    animGroup.add(frontRopeWrap);
    const midRopeWrap = makeMesh('bollard_rope_wrap_l', ropeWrapGeo, matRope);
    midRopeWrap.position.set(pilingX, 0, pilingZs[0]);
    animGroup.add(midRopeWrap);
    ropeWrapGeo.dispose();

    const stringerGeo = makeRoundedBox(0.14 * S, 0.16 * S, L.pierD - 0.12 * S, 0.025 * S, 1, 2.5);
    for (const [si, sx] of [-L.pierW * 0.34, 0, L.pierW * 0.34].entries()) {
        const st = makeMesh(`pier_stringer_${si + 1}`, stringerGeo, matWoodDark);
        st.position.set(sx, L.deckY - L.plankThick - 0.06 * S, 0);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    const plankPitch = L.pierD / L.plankCount;
    const plankD = plankPitch * 0.84;
    const deckGroup = markNamedPart(makeMesh('pier_deck_core', makeRoundedBox(L.pierW - 0.24 * S, 0.04 * S, L.pierD - 0.16 * S, 0.015 * S, 1, 2.5), matWoodDark));
    deckGroup.position.set(0, L.deckY - L.plankThick + 0.015 * S, 0);
    animGroup.add(deckGroup);

    for (let k = 0; k < L.plankCount; k++) {
        const pz = -L.pierD * 0.5 + (k + 0.5) * plankPitch;
        const wVar = L.pierW + (rand() - 0.5) * 0.07 * S;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(wVar, L.plankThick, plankD, 0.024 * S, 2, 2.45));
        const plank = makeMesh(`pier_plank_${k + 1}`, pGeo, k % 3 === 0 ? matWoodDark : matWood);
        plank.position.set((rand() - 0.5) * 0.02 * S, L.deckY - L.plankThick * 0.5 + (rand() - 0.5) * 0.008 * S, pz);
        plank.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.025);
        animGroup.add(plank);
    }

    const curbGeo = makeRoundedBox(0.11 * S, 0.09 * S, L.pierD - 0.22 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`pier_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matWoodDark);
        curb.position.set(sx * (L.pierW * 0.48), L.deckY + 0.035 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const rampStartZ = -L.pierD * 0.5 + 0.06 * S;
    const rampEndZ = shoreZ - 0.06 * S;
    const rampTopY = L.deckY - 0.04 * S;
    const rampBotY = L.plinthH + L.shoreBankH - 0.04 * S;
    const rampLen = Math.hypot(rampStartZ - rampEndZ, rampTopY - rampBotY);
    const rampAng = Math.atan2(rampTopY - rampBotY, rampStartZ - rampEndZ);
    const rampMesh = markNamedPart(makeMesh('pier_entry_ramp', makeRoundedBox(L.pierW * 0.72, 0.09 * S, rampLen + 0.08 * S, 0.025 * S, 2, 2.45), matWood));
    rampMesh.position.set(0, (rampTopY + rampBotY) * 0.5, (rampStartZ + rampEndZ) * 0.5);
    rampMesh.rotation.x = -rampAng;
    animGroup.add(rampMesh);

    const railPostGeo = makeRoundedBox(0.12 * S, L.postH, 0.12 * S, 0.025 * S, 2, 2.5);
    const railTopY = L.deckY + L.postH - 0.12 * S;
    for (let i = 0; i < L.pilingPairs; i++) {
        if (hasLanternAndGear && i === L.pilingPairs - 1) continue;
        const post = makeMesh(`balustrade_post_l_${i + 1}`, railPostGeo, matWood);
        post.position.set(pilingX, L.deckY + L.postH * 0.5 - 0.02 * S, pilingZs[i]);
        animGroup.add(post);
    }
    railPostGeo.dispose();

    for (let i = 0; i < L.pilingPairs - 1; i++) {
        const zA = pilingZs[i];
        const zB = pilingZs[i + 1];
        const zMid = (zA + zB) * 0.5;
        const ropePts = [
            [pilingX, railTopY, zA],
            [pilingX, railTopY - 0.11 * S, (zA + zMid) * 0.5],
            [pilingX, railTopY - 0.15 * S, zMid],
            [pilingX, railTopY - 0.11 * S, (zMid + zB) * 0.5],
            [pilingX, railTopY, zB]
        ];
        const ropeSpan = makeMesh(`balustrade_rope_${i + 1}`, makeTaperedTube(ropePts, 0.032 * S, 16, 8), matRope);
        animGroup.add(ropeSpan);
    }

    const rLife = 0.25 * S;
    const lifePts = [];
    for (let k = 0; k < 18; k++) {
        const a = (k / 18) * Math.PI * 2;
        lifePts.push([Math.cos(a) * rLife, Math.sin(a) * rLife, 0]);
    }
    const lifeRing = markNamedPart(makeMesh('pier_life_preserver', makeTaperedTube(lifePts, 0.068 * S, 24, 10, { closed: true }), matCream));
    lifeRing.position.set(pilingX + 0.095 * S, L.deckY + 0.54 * S, pilingZs[0]);
    lifeRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lifeRing);

    const strapGeo = makeRoundedBox(0.08 * S, 0.15 * S, 0.15 * S, 0.02 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = k * Math.PI * 0.5 + Math.PI * 0.25;
        const strap = makeMesh(`life_ring_band_${k + 1}`, strapGeo, matCloth);
        strap.position.set(pilingX + 0.095 * S, L.deckY + 0.54 * S + Math.sin(a) * rLife, pilingZs[0] + Math.cos(a) * rLife);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const ladderZ = pilingZs[L.pilingPairs - 1] - 0.62 * S;
    const ladderX = -L.pierW * 0.5 - 0.03 * S;
    const ladderTopY = L.deckY + 0.14 * S;
    const ladderBotY = L.plinthH - 0.04 * S;
    for (const [li, dz] of [-0.22 * S, 0.22 * S].entries()) {
        makeStrutBetween(`boarding_ladder_rail_${li + 1}`, [ladderX, ladderBotY, ladderZ + dz], [ladderX, ladderTopY, ladderZ + dz], 0.034 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
    }
    for (let r = 0; r < 4; r++) {
        const ry = ladderBotY + 0.18 * S + r * 0.22 * S;
        makeStrutBetween(`boarding_ladder_rung_${r + 1}`, [ladderX, ry, ladderZ - 0.22 * S], [ladderX, ry, ladderZ + 0.22 * S], 0.024 * S, matWood, { parent: animGroup, embed: 0.015 * S });
    }

    const cleatBaseGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5);
    const cleatHornGeo = makeRoundedBox(0.06 * S, 0.045 * S, 0.30 * S, 0.015 * S, 1, 2.5);
    for (const [ci, cz] of [zStart + 0.72 * S, zEnd - 0.12 * S].entries()) {
        const cb = makeMesh(`mooring_cleat_base_${ci + 1}`, cleatBaseGeo, matIron);
        cb.position.set(-L.pierW * 0.48, L.deckY + 0.09 * S, cz);
        const ch = makeMesh(`mooring_cleat_horn_${ci + 1}`, cleatHornGeo, matIron);
        ch.position.set(-L.pierW * 0.48, L.deckY + 0.135 * S, cz);
        animGroup.add(cb, ch);
    }
    cleatBaseGeo.dispose();
    cleatHornGeo.dispose();

    const signMat = makeCanvasDecal('mat_pier_compass_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.water });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    if (hasLanternAndGear) {
        const armY = L.deckY + L.lanternPostH - 0.18 * S;
        const armTipX = pilingX - 0.64 * S;
        makeStrutBetween('lantern_gallows_arm', [pilingX + 0.10 * S, armY, zEnd], [armTipX, armY, zEnd], 0.052 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_gallows_brace', [pilingX, armY - 0.44 * S, zEnd], [pilingX - 0.38 * S, armY, zEnd], 0.038 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });

        const lanTopY = armY - 0.22 * S;
        const lanH = 0.36 * S;
        makeStrutBetween('lantern_chain', [armTipX + 0.06 * S, armY, zEnd], [armTipX + 0.06 * S, lanTopY, zEnd], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lx = armTipX + 0.06 * S;
        const capGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.05 * S], [0.06 * S, 0.11 * S], [0, 0.12 * S]], 10);
        const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', capGeo, matBrass));
        lanCap.position.set(lx, lanTopY - 0.11 * S, zEnd);
        const lanBase = makeMesh('harbor_lantern_base', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
        lanBase.position.set(lx, lanTopY - 0.11 * S - lanH, zEnd);
        const lanCore = markNamedPart(makeMesh('harbor_lantern_glass', makeRoundedBox(0.17 * S, lanH - 0.04 * S, 0.17 * S, 0.03 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(lx, lanTopY - 0.11 * S - lanH * 0.5, zEnd);
        animGroup.add(lanCap, lanBase, lanCore);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`lantern_cage_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lx + sx * 0.095 * S, lanTopY - 0.11 * S - lanH, zEnd + sz * 0.095 * S],
                    [lx + sx * 0.095 * S, lanTopY - 0.11 * S, zEnd + sz * 0.095 * S],
                    0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S });
            }
        }

        const signArmY = L.deckY + 1.56 * S;
        const signCenterZ = zEnd - 0.42 * S;
        makeStrutBetween('pier_sign_arm', [pilingX, signArmY, zEnd], [pilingX, signArmY, signCenterZ - 0.34 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        const signBoard = markNamedPart(makeMesh('pier_sign_board', makeRoundedBox(0.08 * S, 0.42 * S, 0.54 * S, 0.02 * S, 2, 2.5), matWood));
        signBoard.position.set(pilingX, signArmY - 0.36 * S, signCenterZ);
        animGroup.add(signBoard);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`pier_sign_chain_${dz > 0 ? 'f' : 'b'}`, [pilingX, signArmY, signCenterZ + dz], [pilingX, signArmY - 0.16 * S, signCenterZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        mountSurfaceDecal('pier_sign_decal_l', signBoard, signMat, [0.36 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('pier_sign_decal_r', signBoard, signMat, [0.36 * S, 0.36 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: animGroup });

        const crateX = -L.pierW * 0.20;
        const crateZ = zEnd - 0.36 * S;
        const crateW = 0.62 * S, crateH = 0.34 * S, crateD = 0.46 * S;
        const crateBody = markNamedPart(makeMesh('fishing_crate', makeRoundedBox(crateW, crateH, crateD, 0.025 * S, 2, 2.5), matWood));
        crateBody.position.set(crateX, L.deckY + crateH * 0.5 - 0.012 * S, crateZ);
        crateBody.rotation.y = 0.22;
        animGroup.add(crateBody);

        const crateRim = makeMesh('fishing_crate_rim', makeRoundedBox(crateW + 0.04 * S, 0.06 * S, crateD + 0.04 * S, 0.015 * S, 1, 2.5), matWoodDark);
        crateRim.position.set(crateX, L.deckY + crateH - 0.02 * S, crateZ);
        crateRim.rotation.y = 0.22;
        animGroup.add(crateRim);

        const fishGeo = makeLatheProfile([
            [0, -0.18 * S],
            [0.024 * S, -0.14 * S],
            [0.068 * S, -0.02 * S],
            [0.072 * S, 0.06 * S],
            [0.048 * S, 0.14 * S],
            [0, 0.18 * S]
        ], 10, [0.58, 1.0, 1.0]);
        const tailPts = [[0, 0], [-0.075 * S, -0.065 * S], [-0.055 * S, 0], [-0.075 * S, 0.065 * S]];
        const tailGeo = makeBeveledExtrude(tailPts, 0.018 * S, 0.004 * S, { axis: 'z' });
        for (const [fi, dx, dz, ry] of [[1, -0.10 * S, -0.04 * S, 0.5], [2, 0.10 * S, 0.05 * S, -0.8]]) {
            const fish = makeMesh(`crate_fish_${fi}`, fishGeo, matFish);
            fish.position.set(crateX + dx, L.deckY + crateH + 0.025 * S, crateZ + dz);
            fish.rotation.set(Math.PI * 0.5, ry, 0.18);
            animGroup.add(fish);
            const fTail = makeMesh(`crate_fish_tail_${fi}`, tailGeo, matFish);
            fTail.position.set(crateX + dx - Math.sin(ry) * 0.17 * S, L.deckY + crateH + 0.03 * S, crateZ + dz - Math.cos(ry) * 0.17 * S);
            fTail.rotation.y = ry + Math.PI * 0.5;
            animGroup.add(fTail);
        }
        fishGeo.dispose();
        tailGeo.dispose();

        const buckX = crateX + 0.56 * S;
        const buckZ = crateZ + 0.14 * S;
        const rBuckBot = 0.13 * S, rBuckTop = 0.17 * S, buckH = 0.30 * S;
        const bucketGeo = makeLatheProfile([
            [0, 0],
            [rBuckBot, 0],
            [rBuckTop, buckH],
            [rBuckTop + 0.016 * S, buckH],
            [rBuckTop + 0.016 * S, buckH - 0.026 * S],
            [rBuckTop - 0.018 * S, buckH - 0.026 * S],
            [rBuckBot - 0.016 * S, 0.03 * S],
            [0, 0.03 * S]
        ], 12);
        const bucket = markNamedPart(makeMesh('bait_bucket', bucketGeo, matWoodDark));
        bucket.position.set(buckX, L.deckY - 0.012 * S, buckZ);
        animGroup.add(bucket);

        const handlePts = [];
        for (let k = 0; k <= 8; k++) {
            const a = (k / 8) * Math.PI;
            handlePts.push([buckX + Math.cos(a) * (rBuckTop + 0.01 * S), L.deckY + buckH - 0.03 * S + Math.sin(a) * 0.14 * S, buckZ]);
        }
        const bucketHandle = makeMesh('bait_bucket_handle', makeTaperedTube(handlePts, 0.012 * S, 12, 6), matIron);
        animGroup.add(bucketHandle);

        const rodBaseX = -L.pierW * 0.36;
        const rodBaseZ = zEnd + 0.02 * S;
        const rodHolder = makeMesh('fishing_rod_holder', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.5), matWoodDark);
        rodHolder.position.set(rodBaseX, L.deckY + 0.08 * S, rodBaseZ);
        animGroup.add(rodHolder);

        const rodPts = [
            [rodBaseX, L.deckY + 0.10 * S, rodBaseZ - 0.04 * S],
            [rodBaseX - 0.04 * S, L.deckY + 0.56 * S, rodBaseZ + 0.22 * S],
            [rodBaseX - 0.10 * S, L.deckY + 0.96 * S, rodBaseZ + 0.52 * S],
            [rodBaseX - 0.14 * S, L.deckY + 1.18 * S, rodBaseZ + 0.86 * S],
            [rodBaseX - 0.16 * S, L.deckY + 1.12 * S, rodBaseZ + 1.18 * S]
        ];
        const rod = markNamedPart(makeMesh('fishing_rod', makeTaperedTube(rodPts, [0.026 * S, 0.022 * S, 0.016 * S, 0.011 * S, 0.007 * S], 18, 8), matWood));
        animGroup.add(rod);

        const reelGeo = makeLatheProfile([[0, -0.028 * S], [0.055 * S, -0.028 * S], [0.055 * S, 0.028 * S], [0, 0.028 * S]], 10);
        const reel = makeMesh('fishing_rod_reel', reelGeo, matBrass);
        reel.position.set(rodBaseX - 0.02 * S, L.deckY + 0.32 * S, rodBaseZ + 0.12 * S);
        reel.rotation.z = Math.PI * 0.5;
        animGroup.add(reel);

        const tipPt = rodPts[rodPts.length - 1];
        const bobberY = L.plinthH + 0.06 * S;
        makeStrutBetween('fishing_line', tipPt, [tipPt[0], bobberY, tipPt[2]], 0.005 * S, matCream, { parent: animGroup, embed: 0.01 * S });
        const bobberTop = makeMesh('fishing_bobber_top', makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 1.15 }), matCloth);
        bobberTop.position.set(tipPt[0], bobberY + 0.02 * S, tipPt[2]);
        const bobberBot = makeMesh('fishing_bobber_bot', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.85 }), matCream);
        bobberBot.position.set(tipPt[0], bobberY - 0.015 * S, tipPt[2]);
        animGroup.add(bobberTop, bobberBot);

        const coilPts = [];
        const coilX = L.pierW * 0.18;
        const coilZ = zStart + 0.78 * S;
        for (let k = 0; k <= 34; k++) {
            const u = k / 34;
            const ang = u * Math.PI * 6.2;
            const rCoil = (0.07 + u * 0.18) * S;
            coilPts.push([coilX + Math.cos(ang) * rCoil, L.deckY + 0.022 * S, coilZ + Math.sin(ang) * rCoil]);
        }
        const ropeCoil = makeMesh('deck_rope_coil', makeTaperedTube(coilPts, 0.026 * S, 36, 8), matRope);
        animGroup.add(ropeCoil);
    }

    const topMountY = hasLanternAndGear ? (L.deckY + L.lanternPostH + 0.02 * S) : (L.deckY + L.bollardExtraH + 0.02 * S);
    addSocket('front_entry', animGroup, [0, L.deckY, L.pierD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [pilingX, topMountY, zEnd], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pier_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pier_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + (L.deckY - L.plinthH) * 0.5, 0],
        halfExtents: [L.pierW * 0.5, (L.deckY - L.plinthH) * 0.5, L.pierD * 0.5],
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